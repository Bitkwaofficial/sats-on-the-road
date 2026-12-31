// Only report a signup after the existing Sheets service acknowledges the append.
const endpoint = 'https://script.google.com/macros/s/AKfycbyXAwhmXX9KF0Tqz972JmjLJSxTqgDwYVKW5RmAu8wfa355Fl8BfAE04z70hF9gtd9ocg/exec';
const limits = {role:10,name:100,business:150,category:100,country:100,city:100,phone:40,email:254,source:150,city_ref:100};

module.exports = async function waitlist(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  const fail = status => res.status(status).json({ok:false});
  if (req.method !== 'POST') return fail(405);
  if (req.headers['sec-fetch-site'] === 'cross-site') return fail(403);
  const data = req.body;
  if (!data || data.website || !['merchant','user'].includes(data.role)) return fail(400);
  const entry = {};
  for (const [key, max] of Object.entries(limits)) {
    const value = data[key] ?? '';
    if (typeof value !== 'string' || value.length > max) return fail(400);
    entry[key] = value.trim().replace(/^=/, "'=");
  }
  if (!entry.name || !entry.city || !entry.country || !/^[+() .0-9-]{6,40}$/.test(entry.phone)
      || entry.phone.replace(/\D/g,'').length < 6
      || (entry.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(entry.email))) return fail(400);
  try {
    const response = await fetch(endpoint, {
      method:'POST', headers:{'Content-Type':'text/plain;charset=utf-8'},
      body:JSON.stringify(entry), signal:AbortSignal.timeout(15000)
    });
    if (!response.ok || (await response.json()).ok !== true) return fail(502);
    return res.status(200).json({ok:true});
  } catch {
    return fail(503);
  }
};
