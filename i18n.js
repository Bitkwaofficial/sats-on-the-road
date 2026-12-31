/* Sats On The Road: bilingual EN/FR.
   Retrofit i18n by translating DOM text against a source-string dictionary,
   so the English HTML stays the single source of truth. */
(function i18n() {
  // French for every phrase that differs from English. Keys are the English
  // text, normalised (single spaces, straight quotes, plain hyphens).
  const FR = {
    "West Africa / Pilot journey": "Afrique de l’Ouest / Voyage pilote",
    "Explore the journey": "Explorer le parcours",
    "Cotonou, Benin": "Cotonou, Bénin",
    "Lagos, Nigeria": "Lagos, Nigéria",
    "West Africa, 17 Apr 2026": "Afrique de l’Ouest, 17 avr. 2026",
    "West Africa, 18 Apr 2026": "Afrique de l’Ouest, 18 avr. 2026",
    "West Africa, 23 Apr 2026": "Afrique de l’Ouest, 23 avr. 2026",
    "A roadside portrait": "Un portrait au bord de la route",
    "The orange Bitcoin symbol travels with us, from one roadside stop to the next.": "Le symbole orange de Bitcoin nous accompagne à chaque étape.",
    "Faces of the journey": "Les visages du voyage",
    "A portrait beside the car that carried the Sats On The Road crew across West Africa.": "Un portrait près de la voiture qui a transporté l’équipe Sats On The Road à travers l’Afrique de l’Ouest.",
    "Between stops": "Entre deux étapes",
    "A quiet moment beside the truck, with the names of the partners who helped get it on the road.": "Un moment de calme près du véhicule, où figurent les noms des partenaires qui ont rendu le voyage possible.",
    "Behind the wheel": "Au volant",
    "Our journey began in Lagos with a simple idea. Take Bitcoin lessons to the places where people live and work.": "Notre voyage a commencé à Lagos avec une idée simple. Enseigner Bitcoin là où les gens vivent et travaillent.",
    "A night in Cotonou": "Une nuit à Cotonou",
    "The crew stopped for a photo beneath the Amazon monument. In Cotonou, a fabric seller named Aïcha took her first Lightning payment.": "L’équipe a posé sous le monument de l’Amazone. À Cotonou, Aïcha, vendeuse de tissus, a reçu son premier paiement Lightning.",
    "Meeting Bitcoin Togo": "Rencontre avec Bitcoin Togo",
    "In Lomé, we met the Bitcoin Togo community before heading north to Burkina Faso.": "À Lomé, nous avons rencontré la communauté Bitcoin Togo avant de prendre la route du Burkina Faso.",
    "On stage at Bitcoin Afrique": "Sur scène à Bitcoin Afrique",
    "At Bitcoin Afrique, the talk turned to a second use for an old phone as a Bitcoin hardware wallet.": "À Bitcoin Afrique, nous avons parlé de la possibilité de transformer un ancien téléphone en portefeuille matériel Bitcoin.",
    "In the audience": "Dans le public",
    "From the road to the conference hall, the pilot journey brought us to Conférence Bitcoin Afrique in Ouagadougou.": "Après la route, place à la Conférence Bitcoin Afrique à Ouagadougou.",
    "The final stop": "La dernière étape",
    "The West Africa pilot ended here. The next leg starts in Ghana and heads west towards Dakar, Senegal.": "Le voyage pilote en Afrique de l’Ouest s’est terminé ici. La prochaine étape commence au Ghana et se poursuit vers Dakar, au Sénégal.",
    "West Africa": "Afrique de l’Ouest",
    "Pilot journey": "Voyage pilote",
    "April 2026": "Avril 2026",
    "Scan to send sats · bitkwa@blink.sv": "Scannez pour envoyer des sats · bitkwa@blink.sv",
    "Lagos, Nigeria / Starting point": "Lagos, Nigéria / Départ",
    "We teach people to use Bitcoin wallets and help shopkeepers take their first payment, one community at a time.": "Nous apprenons aux gens à utiliser un portefeuille Bitcoin et aidons les commerçants à accepter leur premier paiement, une communauté à la fois.",
    "Bring us to your city": "Invitez-nous",
    "Learn Bitcoin": "Découvrir Bitcoin",
    "Cotonou, Benin / Market story": "Cotonou, Bénin / Au marché",
    "Aïcha took her first Lightning payment for wax print, then showed three neighbours how to do it.": "Aïcha a reçu son premier paiement Lightning pour du wax, puis a montré à trois voisins comment faire.",
    "Read the story": "Lire le récit",
    "Try the lesson": "Voir la leçon",
    "Two metres": "Deux mètres",
    "of fabric.": "de tissu.",
    "Lomé, Togo / Community meetup": "Lomé, Togo / Rencontre communautaire",
    "In Lomé, we met the Bitcoin Togo community before heading north to Ouagadougou.": "À Lomé, nous avons rencontré la communauté Bitcoin Togo avant de prendre la route vers le nord, direction Ouagadougou.",
    "Learn about sats": "Découvrir les sats",
    "See the photos": "Voir les photos",
    "Meeting": "Rencontre avec",
    "Bitcoin Togo.": "Bitcoin Togo.",
    "Ouagadougou / Burkina Faso": "Ouagadougou / Burkina Faso",
    "The pilot ended in Burkina Faso. The next leg starts in Ghana and heads west to Dakar, Senegal.": "Le voyage pilote s’est achevé au Burkina Faso. La prochaine étape commence au Ghana et se poursuit vers Dakar, au Sénégal.",
    "Explore the route": "Voir le trajet",
    "Fuel the truck": "Soutenir le camion",
    "Three stops.": "Trois étapes.",
    "Eight ahead.": "Huit à venir.",
    // Bitcoin lessons
    "Bitcoin for beginners": "Bitcoin pour débutants",
    "Learn about Bitcoin wallets and Lightning payments": "Découvrir les portefeuilles Bitcoin et les paiements Lightning",
    "Bitcoin basics": "Les bases du Bitcoin",
    "A first lesson from the markets of West Africa.": "Une première leçon inspirée des marchés d’Afrique de l’Ouest.",
    "At a fabric stall in Cotonou, Benin, our team paid for two metres of cloth in sats. The seller then showed three neighbours how to do it. What did they see on her phone?": "Sur un marché de Cotonou, au Bénin, notre équipe a payé deux mètres de tissu en sats. La vendeuse a ensuite montré à trois voisins comment faire. Qu’ont-ils vu sur son téléphone ?",
    "Read the story from Cotonou": "Lire le récit de Cotonou",
    "What is a satoshi?": "Qu’est-ce qu’un satoshi ?",
    "A satoshi, or sat, is one hundred millionth of a bitcoin. BTC and sats are two units for the same money. A wallet can display a small amount without a long string of zeros.": "Un satoshi, ou sat, est un cent-millionième de bitcoin. BTC et sats sont deux unités de la même monnaie. Un portefeuille peut ainsi afficher un petit montant sans une longue série de zéros.",
    "What does a Bitcoin wallet do?": "À quoi sert un portefeuille Bitcoin ?",
    "A wallet lets you request a payment, send bitcoin and check your transaction history. With a self-custody wallet, you control the keys that authorise spending. With a custodial service, a provider controls those keys.": "Un portefeuille permet de demander un paiement, d’envoyer des bitcoins et de consulter les transactions. En garde autonome, vous contrôlez les clés qui autorisent les dépenses. Avec un service de garde, le prestataire contrôle ces clés.",
    "A payment QR code is for the customer. A recovery phrase is private. If a wallet gives you recovery words, keep them offline and never share them with a trainer, customer or support agent.": "Le code QR de paiement est destiné au client. La phrase de récupération est privée. Si votre portefeuille fournit des mots de récupération, gardez-les hors ligne et ne les communiquez jamais à un formateur, un client ou un agent d’assistance.",
    "How can a shop accept a Lightning payment?": "Comment un commerce peut-il accepter un paiement Lightning ?",
    "Lightning is a payment network built on Bitcoin. Imagine a customer buying fabric at a market in Lagos. Both people have wallets that support Lightning.": "Lightning est un réseau de paiement qui utilise Bitcoin. Imaginez un achat de tissu sur un marché de Lagos. Les deux personnes ont un portefeuille compatible avec Lightning.",
    "The seller agrees a price in naira with the customer and checks the equivalent amount in sats. The exchange rate can change.": "Le vendeur convient du prix en nairas avec le client et vérifie son équivalent en sats. Le taux de change peut varier.",
    "The seller selects Receive, enters the amount and shows the Lightning invoice as a QR code.": "Le vendeur choisit Recevoir, saisit le montant et présente la facture Lightning sous forme de code QR.",
    "The customer scans the code, reviews the amount and any fee, then confirms.": "Le client scanne le code, vérifie le montant et les frais éventuels, puis confirme.",
    "The seller checks their own wallet for the completed payment and the correct amount. A screenshot on the buyer's phone is not proof of receipt.": "Le vendeur vérifie dans son propre portefeuille que le paiement est terminé et que le montant est correct. Une capture d’écran du client ne prouve pas la réception.",
    "Try it without sending money": "Faire un essai sans envoyer d’argent",
    "Enter 1,000 in the converter. Switch between Nigerian naira (NGN), Ghanaian cedis (GHS) and West African CFA francs (XOF). Why does the number of sats change when the number you typed stays the same?": "Saisissez 1 000 dans le convertisseur. Passez du naira nigérian (NGN) au cedi ghanéen (GHS) puis au franc CFA ouest-africain (XOF). Pourquoi le nombre de sats change-t-il alors que le nombre saisi reste identique ?",
    "Open the sats converter": "Ouvrir le convertisseur de sats",
    "See the answer": "Voir la réponse",
    "Each currency has its own exchange rate against bitcoin. The number of sats in one bitcoin always stays the same.": "Chaque monnaie a son propre taux de change avec le bitcoin. Le nombre de sats dans un bitcoin reste toujours le même.",
    "Where can I learn in person?": "Où apprendre en personne ?",
    "Our pilot took us through Benin, Togo and Burkina Faso. Explore the planned route to Dakar, Senegal, or invite the team to your community.": "Notre tournée pilote a traversé le Bénin, le Togo et le Burkina Faso. Découvrez le parcours prévu jusqu’à Dakar, au Sénégal, ou invitez notre équipe dans votre communauté.",
    "Follow the West Africa Bitcoin road trip": "Suivre le voyage Bitcoin en Afrique de l’Ouest",
    "Request a Bitcoin workshop in Nigeria": "Demander un atelier Bitcoin au Nigeria",
    "Invite the team to another country": "Inviter l’équipe dans un autre pays",
    "Bitcoin workshops for communities and local shops across Nigeria.": "Des ateliers Bitcoin pour les communautés et les commerces du Nigeria.",
    "How a Bitcoin wallet works": "Comprendre les portefeuilles Bitcoin",
    "How shops accept Lightning payments": "Comment accepter les paiements Lightning en boutique",

    // Nigeria zone explorer and visit requests
    "Six zones.": "Six zones.",
    "One movement.": "Un mouvement.",
    "Bitcoin education. Local merchants. Your city next.": "Éducation Bitcoin. Commerçants locaux. Et votre ville ensuite.",
    "Geopolitical zones": "Zones géopolitiques",
    "States": "États",
    "states": "États",
    "Federal Capital Territory": "Territoire de la capitale fédérale",
    "Explore Nigeria": "Explorer le Nigéria",
    "Find your": "Trouvez votre",
    "zone.": "zone.",
    "Tap a zone. See its states. Request a visit.": "Choisissez une zone. Découvrez ses États. Demandez une visite.",
    "North West": "Nord-Ouest",
    "North East": "Nord-Est",
    "North Central": "Centre-Nord",
    "South West": "Sud-Ouest",
    "South East": "Sud-Est",
    "South South": "Sud-Sud",
    "Zone diagram · not to scale": "Schéma des zones · non à l’échelle",
    "Country focus": "Projet national",
    "States / FCT": "États / FCT",
    "Proposed hub": "Pôle proposé",
    "Open for city requests": "Demandes de visite ouvertes",
    "Request a city visit →": "Demander une visite →",
    "Hubs are proposed. Visit dates follow confirmation.": "Les pôles sont proposés. Les dates seront publiées après confirmation.",
    "Learn.": "Apprendre.",
    "Wallets & self-custody": "Portefeuilles et auto-conservation",
    "Accept.": "Accepter.",
    "Real merchant payments": "Paiements chez les commerçants",
    "Connect.": "Se réunir.",
    "Local people. Lasting communities.": "Des liens locaux. Des communautés durables.",
    "Your city could be next": "Votre ville pourrait être la prochaine",
    "Bring Sats On The Road": "Invitez Sats On The Road",
    "Your City.": "Votre Ville.",
    "to Your City.": "dans votre ville.",
    "Tell us about your city": "Présentez-nous votre ville",
    "Meet the local host team": "Rencontrez l’équipe locale",
    "Confirm a date together": "Convenons d’une date",
    "Requests are invitations, not confirmed bookings.": "Les demandes sont des invitations, pas des réservations confirmées.",
    "Your name *": "Votre nom *",
    "Email *": "E-mail *",
    "State / FCT *": "État / FCT *",
    "City / town *": "Ville *",
    "Choose your state": "Choisissez votre État",
    "Phone / WhatsApp (optional)": "Téléphone / WhatsApp (facultatif)",
    "Community / organisation (optional)": "Communauté / organisation (facultatif)",
    "Expected participants *": "Participants attendus *",
    "Choose a range": "Choisissez une fourchette",
    "Not sure yet": "Pas encore sûr",
    "Can you help with a venue? *": "Pouvez-vous proposer un lieu ? *",
    "Choose an option": "Choisissez une option",
    "Yes": "Oui",
    "Need support": "Besoin d’aide",
    "Your idea / preferred dates (optional)": "Votre idée / dates souhaitées (facultatif)",
    "Your details go to the Sats On The Road team to coordinate your request.": "Vos coordonnées sont transmises à l’équipe Sats On The Road pour organiser votre demande.",
    "Prefer email?": "Par e-mail",
    // Countries and Nigeria
    "Country focus / Nigeria": "Projet national / Nigéria",
    "Your city next?": "Et votre ville ?",
    "Invite the team to run a practical Bitcoin workshop in your market, school or community.": "Invitez notre équipe à animer un atelier pratique sur Bitcoin dans votre marché, votre école ou votre quartier.",
    "Zones": "Zones",
    "Federal capital": "Capitale fédérale",
    "Choose your zone": "Choisissez votre zone",
    "Hubs are proposed. Dates are confirmed with local hosts.": "Les villes proposées sont indicatives. Les dates sont fixées avec les organisateurs locaux.",
    "Host a workshop": "Organiser un atelier",
    "Bring us to your city.": "Invitez-nous dans votre ville.",
    "Review your details": "Vérifiez vos coordonnées",
    "Send request →": "Envoyer la demande →",
    "Edit details": "Modifier",
    "Countries": "Pays",
    "Nigeria": "Nigéria",
    "Explore the Nigeria project →": "Découvrir le projet Nigeria →",
    "Africa": "Afrique",
    "Bringing": "Apporter",
    "to everyday": "au quotidien au",
    "Nigeria.": "Nigéria.",
    "Practical Bitcoin education, merchant onboarding and community connections. One city, one market, one conversation at a time.": "Éducation pratique au Bitcoin, accompagnement des commerçants et liens communautaires. Une ville, un marché, une conversation à la fois.",
    "Join the Nigeria project": "Rejoindre le projet Nigeria",
    "Bring us to your city →": "Invitez-nous dans votre ville →",
    "One African movement. A deeper focus on Nigeria.": "Un mouvement africain. Un engagement approfondi au Nigéria.",
    "Our mission": "Notre mission",
    "Get involved": "Participer",
    "Our route": "Notre itinéraire",
    "Local updates": "Actualités locales",
    "People & partners": "Équipe et partenaires",
    "The country project": "Le projet national",
    "African ambition.": "Une ambition africaine.",
    "Local roots.": "Des racines locales.",
    "Nigeria is our first deep country focus: a place to connect education, everyday payments and the people who keep the movement going.": "Le Nigéria est notre premier projet national approfondi : un lieu où réunir éducation, paiements quotidiens et acteurs du mouvement.",
    "Our goal is to help people understand Bitcoin, practise self-custody and explore real merchant payments. We want local educators, businesses and community hosts to help shape what happens next.": "Notre objectif : aider chacun à comprendre Bitcoin, à pratiquer l’auto-conservation et à explorer les paiements chez les commerçants. Nous invitons les éducateurs, entreprises et communautés locales à construire la suite.",
    "Explore the wider African mission →": "Découvrir la mission africaine →",
    "Find your place": "Trouvez votre place",
    "on the": "sur la",
    "road.": "route.",
    "For curious minds": "Pour les curieux",
    "Learn Bitcoin.": "Comprendre Bitcoin.",
    "Explore wallets, self-custody and Lightning payments through practical learning. Register your interest in activities in Nigeria.": "Découvrez les portefeuilles, l’auto-conservation et les paiements Lightning par la pratique. Inscrivez-vous pour les activités au Nigéria.",
    "Join the waitlist →": "Rejoindre la liste d’attente →",
    "For local businesses": "Pour les entreprises locales",
    "Accept Bitcoin.": "Accepter Bitcoin.",
    "Interested in accepting Bitcoin at your business? Tell us where you operate and join the merchant waitlist.": "Vous souhaitez accepter Bitcoin dans votre entreprise ? Indiquez-nous votre ville et rejoignez la liste d’attente des commerçants.",
    "Register your business →": "Inscrire votre entreprise →",
    "For community builders": "Pour les acteurs locaux",
    "Host the truck.": "Accueillir le camion.",
    "Bring together a community, suggest a workshop venue or volunteer your time. Help us plan a meaningful stop in your city.": "Réunissez une communauté, proposez un lieu d’atelier ou devenez bénévole. Aidez-nous à préparer une étape utile dans votre ville.",
    "Talk to the team →": "Contacter l’équipe →",
    "The road through Nigeria": "La route à travers le Nigéria",
    "It starts with": "Tout commence par",
    "connection.": "rencontre.",
    "Lagos is the starting point of the published West African route. Follow the continental journey and help shape future stops within Nigeria.": "Lagos est le point de départ de l’itinéraire publié en Afrique de l’Ouest. Suivez le voyage continental et contribuez aux prochaines étapes au Nigéria.",
    "Follow the African route →": "Suivre l’itinéraire africain →",
    "On the African route": "Sur l’itinéraire africain",
    "The journey connects Lagos with Cotonou and the wider West African route.": "Le voyage relie Lagos à Cotonou et au reste de l’itinéraire ouest-africain.",
    "Where should we go next?": "Quelle sera la prochaine étape ?",
    "Tell us about your city, community or business. Nigeria visit dates will be shared when confirmed.": "Parlez-nous de votre ville, communauté ou entreprise. Les dates au Nigéria seront publiées après confirmation.",
    "Suggest a stop →": "Proposer une étape →",
    "The people.": "Les personnes.",
    "The progress.": "Les progrès.",
    "The next stop.": "La prochaine étape.",
    "Events & workshops": "Événements et ateliers",
    "Confirmed Nigeria dates and venues will appear here as they are announced. Join the waitlist and select your city to express interest.": "Les dates et lieux confirmés au Nigéria seront annoncés ici. Rejoignez la liste d’attente et indiquez votre ville.",
    "Register your interest →": "Manifester votre intérêt →",
    "Merchants & stories": "Commerçants et récits",
    "Run a business, teach Bitcoin or have a story from your community? Help us document the people building adoption in Nigeria.": "Vous dirigez une entreprise, enseignez Bitcoin ou avez un récit à partager ? Aidez-nous à présenter les acteurs de l’adoption au Nigéria.",
    "Share your story →": "Partager votre récit →",
    "Impact on the ground": "Impact sur le terrain",
    "Nigeria-specific reports will be shared here as activities are documented. Explore stories and photographs from the wider African journey.": "Les rapports sur le Nigéria seront publiés ici à mesure que les activités seront documentées. Découvrez les récits et photos du voyage africain.",
    "Explore the movement →": "Découvrir le mouvement →",
    "Built with people": "Construit avec ceux",
    "show up.": "s’engagent.",
    "Educators, merchants, volunteers and local organisations: help build the Nigeria project with us.": "Éducateurs, commerçants, bénévoles et organisations locales : construisons ensemble le projet Nigeria.",
    "Partner with us in Nigeria": "Devenir partenaire au Nigéria",
    "Part of Sats On The Road Africa.": "Un projet de Sats On The Road Africa.",
    "a connection.": "une rencontre.",
    "who show up.": "qui s’engagent.",
    "Country focus · Nigeria": "Projet national · Nigéria",
    "Bitcoin education in your city.": "L’éducation Bitcoin dans votre ville.",
    "Six geopolitical zones. Explore the Nigeria project and invite the truck to your community.": "Six zones géopolitiques. Découvrez le projet Nigeria et invitez le camion dans votre communauté.",
    "Explore Sats On The Road Nigeria →": "Découvrir Sats On The Road Nigeria →",
    // Nav
    "Journey": "Le trajet",
    "Stories": "Récits",
    "Gallery": "Galerie",
    "Partners": "Partenaires",
    "Fuel the truck →": "Faire un don →",
    "Africa · 2026": "Afrique · 2026",
    // Hero
    "Currently in motion · Nigeria → Ghana": "En route · Nigéria → Ghana",

    "We teach people to set up a Bitcoin wallet and help local shops accept their first payment.": "Nous aidons les habitants à créer un portefeuille Bitcoin et les commerces à accepter leur premier paiement.",

    "Fuel the next leg": "Financer la prochaine étape",
    "Follow the route": "Suivre le trajet",
    "Kilometres driven": "Kilomètres parcourus",
    "Merchants onboarded": "Commerçants intégrés",
    "Countries crossed": "Pays traversés",
    // Mission
    "A bitcoin standard,": "Un standard Bitcoin,",
    "delivered by road.": "livré par la route.",
    "Meet people where they are.": "Aller vers les gens, là où ils sont.",
    "No conferences. No livestreams. We pull up at marketplaces, fishing ports and roadside stalls and sit down with the people who'd most benefit from a neutral, open monetary network.":
      "Pas de conférences. Pas de directs. On s'arrête sur les marchés, les ports de pêche et les étals au bord de la route, et on s'assoit avec celles et ceux qui profiteraient le plus d'un réseau monétaire neutre et ouvert.",
    "Self-custody, by default.": "L'auto-conservation, par défaut.",
    "Every wallet we install is non-custodial. Every seed phrase is written by its owner. Sovereignty isn't a slide; it's a thing you do with your hands.":
      "Chaque portefeuille que nous installons est auto-hébergé. Chaque phrase de récupération est écrite par son propriétaire. La souveraineté n'est pas une diapositive ; c'est quelque chose que l'on fait de ses propres mains.",
    "Build for low-bandwidth life.": "Conçu pour la vie à faible débit.",
    "Spotty 2G, dead batteries, USSD phones, intermittent power. We test every flow against the worst conditions on the route, because that's where it has to work.":
      "2G capricieuse, batteries à plat, téléphones USSD, électricité intermittente. On teste chaque parcours dans les pires conditions de la route, car c'est là qu'il doit fonctionner.",
    "Train the trainers.": "Former les formateurs.",
    "In every town we leave behind a local educator with the materials, wallet, and merchant network to keep onboarding long after the truck has driven on.":
      "Dans chaque ville, nous laissons un formateur local avec le matériel, le portefeuille et le réseau de commerçants pour continuer à intégrer les gens bien après le départ du camion.",
    // Journey
    "02 / The route": "02 / Le trajet",
    "14,820 km of orange road.": "14 820 km de route orange.",
    "From Lagos to Dakar, tracing the West African coast with an inland leg through Ouagadougou. Nine languages, one rolling classroom.":
      "De Lagos à Dakar, en longeant la côte ouest-africaine avec une étape intérieure par Ouagadougou. Neuf langues, une salle de classe roulante.",
    "Route legs": "Étapes du trajet",
    "Lagos → Dakar · 11 legs": "Lagos → Dakar · 11 étapes",
    "Complete": "Terminée",
    "Up next": "Prochaine étape",
    "Planned": "Prévue",
    // Impact
    "03 / Impact, so far": "03 / Impact, à ce jour",
    "Numbers from the dashboard.": "Les chiffres du tableau de bord.",
    "people onboarded to a self-custodial wallet": "personnes équipées d'un portefeuille auto-hébergé",
    "merchants now accepting Lightning": "commerçants acceptent désormais le Lightning",
    "local educators trained & equipped": "formateurs locaux formés et équipés",
    "driven across nine countries": "parcourus à travers neuf pays",
    "circulated through merchant rails to date": "en circulation via les commerçants à ce jour",
    "countries reached on the planned route": "pays atteints sur le trajet prévu",
    // Stories
    "04 / On the ground": "04 / Sur le terrain",
    "Stories from the truck.": "Récits depuis le camion.",
    "Cotonou, Benin · Day 19": "Cotonou, Bénin · Jour 19",
    "\"It's the first money I own without a bank's permission.\"":
      "« C'est le premier argent qui m'appartient sans l'autorisation d'une banque. »",
    "Aïcha runs a roadside fabric stall in Cotonou. We set her up with a Lightning wallet on a five-year-old Android, paid for two metres of wax print in sats, and watched her show three of her neighbours how to do the same before we'd finished our coffee.":
      "Aïcha tient un étal de tissus au bord de la route à Cotonou. Nous lui avons installé un portefeuille Lightning sur un Android de cinq ans, payé deux mètres de wax en sats, et l'avons vue montrer à trois de ses voisines comment faire pareil avant même que nous ayons fini notre café.",
    "11 merchants onboarded": "11 commerçants intégrés",
    "🛞 312 km from previous stop": "🛞 312 km depuis l'étape précédente",
    "Lomé, Togo · Day 24": "Lomé, Togo · Jour 24",
    "A classroom on the back of a flatbed.": "Une salle de classe sur un plateau de camion.",
    "Forty-three students. Two laptops. One projector strapped to the side of the truck. By sunset every student had a wallet, a backup, and their first 1,000 sats.":
      "Quarante-trois élèves. Deux ordinateurs portables. Un projecteur sanglé sur le flanc du camion. Au coucher du soleil, chaque élève avait un portefeuille, une sauvegarde et ses premiers 1 000 sats.",
    "Ouagadougou, Burkina Faso · Current stop": "Ouagadougou, Burkina Faso · Étape actuelle",
    "Why Ouaga is the right place to be right now.": "Pourquoi Ouaga est le bon endroit, en ce moment.",
    "Burkina Faso's capital is young, dense and mobile-first, exactly the conditions where a neutral, permissionless money network takes root fastest. This is where we've parked the truck for the West African inland leg.":
      "La capitale du Burkina Faso est jeune, dense et tournée vers le mobile, exactement les conditions où un réseau monétaire neutre et sans permission s'enracine le plus vite. C'est là que nous avons garé le camion pour l'étape intérieure de l'Afrique de l'Ouest.",
    "Metro population": "Population de l'agglomération",
    "Under age 25": "Moins de 25 ans",
    "Mobile-money accounts": "Comptes mobile money",
    "majority of adults": "la majorité des adultes",
    "Primary languages": "Langues principales",
    "French · Mooré · Dioula": "Français · Mooré · Dioula",
    // Gallery
    "05 / From the road": "05 / Depuis la route",
    "Faces, markets & kilometres.": "Visages, marchés et kilomètres.",
    "Snapshots from the movement: the crew, the wrapped car, the merchants and the Bitcoin Afrique stage. Tap any photo to enlarge.":
      "Instantanés du mouvement : l'équipe, la voiture floquée, les commerçants et la scène de Bitcoin Afrique. Touchez une photo pour l'agrandir.",
    // Partners
    "06 / The coalition": "06 / La coalition",
    "Powered by an": "Portés par un",
    "open-source village.": "village open-source.",
    "No single sponsor, no single chain-of-command. A web of local builders, grant programs and orange-pilled humans keeping the wheels turning.":
      "Pas de sponsor unique, pas de hiérarchie unique. Un réseau de bâtisseurs locaux, de programmes de financement et de passionnés du Bitcoin qui font tourner les roues.",
    "Pan-African conference": "Conférence panafricaine",
    "Education & media": "Éducation & médias",
    "Self-custody education": "Éducation à l'auto-conservation",
    "Merchant rates": "Taux pour commerçants",
    "Peer-to-peer trading": "Échange pair-à-pair",
    "Supporting sponsor": "Sponsor de soutien",
    "Open education": "Éducation libre",
    "Local community": "Communauté locale",
    "Community": "Communauté",
    "Lightning payments": "Paiements Lightning",
    "Nonprofit": "Association",
    "See all 12 partners": "Voir les 12 partenaires",
    "…and 240+ local merchants, mechanics, hostel owners and fellow travellers we've shared chai, fuel and a sats invoice with along the way.":
      "…et plus de 240 commerçants, mécaniciens, gérants d'auberge et compagnons de route avec qui nous avons partagé du thé, du carburant et une facture en sats en chemin.",
    // CTA
    "07 / Keep us moving": "07 / Aidez-nous à avancer",
    "Pilot Phase 1.0 complete · Phase 1A: 8 countries in 2027": "Phase pilote terminée · Phase 1A : 8 pays en 2027",
    "View the route": "Voir le parcours",
    "Help cover fuel, ferries and border fees for Ghana, Côte d’Ivoire, Liberia, Sierra Leone, Guinea, Guinea-Bissau, The Gambia and Senegal.": "Aidez à financer le carburant, les ferries et les frais de frontière au Ghana, en Côte d’Ivoire, au Liberia, en Sierra Leone, en Guinée, en Guinée-Bissau, en Gambie et au Sénégal.",
    "Full planned route · 14,820 km": "Parcours total prévu · 14 820 km",
    "Phase 1A · 2027": "Phase 1A · 2027",
    "Eight countries ahead.": "Huit pays à parcourir.",
    "Diesel, ferries, border papers, and a lot of wallet stickers. Every sat you send pays for the next merchant we orange-pill.":
      "Du diesel, des ferries, des papiers de douane et beaucoup d'autocollants de portefeuille. Chaque sat que vous envoyez finance le prochain commerçant que nous convertissons au Bitcoin.",
    "Contact us about sponsorship": "Contactez-nous pour un partenariat",
    "Sats converter": "Convertisseur de sats",
    "Your money": "Votre argent",
    "Download image ↓": "Télécharger l'image ↓",
    "Fueled the truck?": "Vous avez ravitaillé le camion ?",
    "Make a card, bring a friend along": "Créez une carte, invitez un ami",
    "Download card ↓": "Télécharger la carte ↓",
    "Post on X": "Publier sur X",
    "Share": "Partager",
    "✍️ Wall of support": "✍️ Mur des soutiens",
    "Messages from the movement.": "Messages du mouvement.",
    "Notes from merchants, learners and supporters we've met along the road. Add yours.":
      "Des mots de commerçants, d'élèves et de soutiens rencontrés sur la route. Ajoutez le vôtre.",
    "Sign the wall →": "Signer le mur →",
    "← Back to site": "← Retour au site",
    "Wall of support": "Mur des soutiens",
    // Contact
    "08 / Say hello": "08 / Dites bonjour",
    "Get in touch.": "Contactez-nous.",
    "Partnerships, press, volunteering, or an invite to bring the truck to your city. Reach us on any channel below, or send a note straight from here.":
      "Partenariats, presse, bénévolat, ou une invitation à amener le camion dans votre ville. Joignez-nous par n'importe quel canal ci-dessous, ou écrivez-nous directement ici.",
    "Email": "E-mail",
    "Call": "Appeler",
    "Name": "Nom",
    "Topic": "Sujet",
    "General enquiry": "Demande générale",
    "Partnership & sponsorship": "Partenariat & sponsoring",
    "Press & media": "Presse & médias",
    "Volunteer / join the crew": "Bénévolat / rejoindre l'équipe",
    "Invite the truck to my city": "Inviter le camion dans ma ville",
    "Send message →": "Envoyer le message →",
    "Sends straight to the Sats On The Road inbox.": "Envoyé directement à la boîte de réception de Sats On The Road.",
    // Footer
    "Driving Bitcoin across the African continent.":
      "Le Bitcoin à travers le continent africain.",
    "Volunteer with us →": "Devenez bénévole →",
    "Keep your seed. Drive Africa. Stack sats.": "Gardez votre seed. Roulez l'Afrique. Empilez des sats.",
    // Multi-page (v2): home hub, CTA bands, page headers
    "Explore": "Explorer",
    "Follow the whole movement.": "Suivez tout le mouvement.",
    "Every part of Sats On The Road, one tap away, the mission behind the wheel, the route so far, the people we meet and the photos from the road.":
      "Chaque facette de Sats On The Road, à portée de clic, la mission derrière le volant, l'itinéraire parcouru, les gens rencontrés et les photos de la route.",
    "The Journey": "Le périple",
    "Why we drive, a bitcoin standard for everyday Africa, delivered by road.":
      "Pourquoi nous roulons, un standard bitcoin pour l'Afrique du quotidien, livré par la route.",
    "14,820 km of orange road, country by country, port to market to border.":
      "14 820 km de route orange, pays par pays, du port au marché à la frontière.",
    "The people and merchants we meet, in their own words, from the truck.":
      "Les gens et les commerçants que nous rencontrons, dans leurs propres mots, depuis le camion.",
    "Faces, markets and kilometres, the road trip in photographs.":
      "Visages, marchés et kilomètres, le périple en photos.",
    "The people powering the trip, and how to sponsor the next leg.":
      "Ceux qui soutiennent le périple, et comment parrainer la prochaine étape.",
    "Fuel the truck": "Financez le camion",
    "Support the next stop and convert your local currency to sats.":
      "Soutenez la prochaine étape et convertissez votre monnaie locale en sats.",
    "Keep it moving": "Gardons le cap",
    "Every sat is a kilometre closer.": "Chaque sat, c'est un kilomètre de plus.",
    "Fuel, data, wallets and merchant kits for the next town on the route.":
      "Carburant, données, portefeuilles et kits marchands pour la prochaine ville.",
    "Bring the truck to you": "Faites venir le camion",
    "Want Sats On The Road in your city?": "Vous voulez Sats On The Road dans votre ville ?",
    "Invite the truck, partner with us, or join the crew on the road.":
      "Invitez le camion, devenez partenaire ou rejoignez l'équipage sur la route.",
    "Get in touch": "Contactez-nous",
    // Wall voices (Stories page)
    "From the wall": "Depuis le mur",
    "Voices from the road.": "Les voix de la route.",
    "A few of the messages people have left on the Wall of Support, the crew, the merchants and the supporters cheering the truck on.":
      "Quelques-uns des messages laissés sur le Mur de soutien, l'équipage, les commerçants et les soutiens qui encouragent le camion.",
    "Read the full wall →": "Voir tout le mur →",
    // Join / waitlist page
    "Join": "Rejoindre",
    "Join the waitlist →": "Rejoindre la liste d'attente →",
    "Join the waitlist": "Rejoindre la liste d'attente",
    "Be first when SOTR goes live in your city.": "Soyez les premiers quand SOTR arrive dans votre ville.",
    "Join the movement": "Rejoignez le mouvement",
    "Get on the list.": "Inscrivez-vous.",
    "Be first when Bitcoin payments go live in your city. Merchants and users, sign up in 20 seconds and we'll reach out before launch.":
      "Soyez les premiers quand les paiements Bitcoin arrivent dans votre ville. Commerçants et utilisateurs, inscrivez-vous en 20 secondes et nous vous contacterons avant le lancement.",
    "I'm a Merchant": "Je suis commerçant",
    "I'm a User": "Je suis utilisateur",
    "The app you're joining, pay anywhere in Africa with Bitcoin.":
      "L'application que vous rejoignez, payez partout en Afrique avec Bitcoin.",
    "Full name": "Nom complet",
    "Business name": "Nom de l'entreprise",
    "Business type": "Type d'activité",
    "Country": "Pays",
    "City / town": "Ville",
    "WhatsApp / phone": "WhatsApp / téléphone",
    "Email": "E-mail",
    "(optional)": "(optionnel)",
    "No spam, we'll only reach out about SOTR going live near you.":
      "Pas de spam, nous vous écrirons uniquement au sujet du lancement de SOTR près de chez vous.",
    "You're on the list.": "Vous êtes sur la liste.",
    "Thanks for joining Sats On The Road. We'll be in touch before launch in your city.":
      "Merci d'avoir rejoint Sats On The Road. Nous vous contacterons avant le lancement dans votre ville.",
    "Share on X": "Partager sur X",
    "Share on WhatsApp": "Partager sur WhatsApp",
    "Scan to join": "Scannez pour rejoindre",
    "On the road? Show this code, anyone can scan it to sign up on the spot.":
      "Sur la route ? Montrez ce code, n'importe qui peut le scanner pour s'inscrire sur place.",
    // 404
    "This road doesn't exist yet.": "Cette route n'existe pas encore.",
    "The page you're looking for moved, or was never on the map. Let's get you back on the route.":
      "La page que vous cherchez a été déplacée, ou n'a jamais existé. Reprenons la route.",
    "Back home": "Retour à l'accueil",
    "The journey": "Le périple",
    // Page headers
    "The Mission": "La mission",
    "Why we drive.": "Pourquoi nous roulons.",
    "Every kilometre of the route.": "Chaque kilomètre de l'itinéraire.",
    "Stories from the road": "Histoires de la route",
    "The people behind the sats.": "Les gens derrière les sats.",
    "Faces, markets and kilometres.": "Visages, marchés et kilomètres.",
    "The people powering the trip.": "Ceux qui soutiennent le périple.",
    "Power the next leg.": "Financez la prochaine étape.",
    "Bring the truck to your city.": "Faites venir le camion dans votre ville.",
  };

  // Sentences split across inline tags: translate whole innerHTML.
  const RICH = [
    { sel: "#rp-title", en: "On the <em>Road.</em>", fr: "Sur la <em>route.</em>" },
    {
      sel: ".hero__title",
      en: 'Driving <em>Bitcoin</em><br> across the<br> <span class="hero__title-stroke">African continent.</span>',
      fr: 'Le <em>Bitcoin</em><br> à travers le<br> <span class="hero__title-stroke">continent africain.</span>',
    },
  ];

  // Attributes (placeholders, aria-labels, data-*).
  const ATTR = [
    { sel: "#roadphotos .rp-controls button:first-child", attr: "aria-label", en: "Previous photo", fr: "Photo précédente" },
    { sel: "#roadphotos .rp-controls button:last-child", attr: "aria-label", en: "Next photo", fr: "Photo suivante" },
    { sel: "#roadphotos .rp-close", attr: "aria-label", en: "Close photo", fr: "Fermer la photo" },
    { sel: "#roadphotos dialog", attr: "aria-label", en: "Photo viewer", fr: "Visionneuse" },
    { sel: ".pilot-controls button:first-of-type", attr: "aria-label", en: "Previous stop", fr: "Étape précédente" },
    { sel: ".pilot-controls button:last-of-type", attr: "aria-label", en: "Next stop", fr: "Étape suivante" },
    { sel: "#cf-name", attr: "placeholder", en: "Your name", fr: "Votre nom" },
    { sel: "#cf-message", attr: "placeholder", en: "Tell us a little about it…", fr: "Dites-nous en un peu plus…" },
    { sel: "#fuelName", attr: "placeholder", en: "Your name (optional)", fr: "Votre nom (facultatif)" },
    { sel: '.wall-form input[name="name"]', attr: "placeholder", en: "Your name", fr: "Votre nom" },
    { sel: '.wall-form input[name="place"]', attr: "placeholder", en: "City, country (optional)", fr: "Ville, pays (facultatif)" },
    { sel: ".wall-form textarea", attr: "placeholder", en: "Leave a message of support…", fr: "Laissez un message de soutien…" },
    { sel: ".lightbox__close", attr: "aria-label", en: "Close", fr: "Fermer" },
    { sel: ".lightbox__nav--prev", attr: "aria-label", en: "Previous", fr: "Précédent" },
    { sel: ".lightbox__nav--next", attr: "aria-label", en: "Next", fr: "Suivant" },
    { sel: "#toTop", attr: "aria-label", en: "Back to top", fr: "Retour en haut" },

    { sel: "#navToggle", attr: "aria-label", en: "Open menu", fr: "Ouvrir le menu" },
    { sel: ".see-all[data-fold='partners']", attr: "data-more", en: "See all 12 partners", fr: "Voir les 12 partenaires" },
    { sel: ".see-all[data-fold='partners']", attr: "data-less", en: "Show fewer", fr: "Voir moins" },
  ];

  const META = {
    title: {
      en: "Sats On The Road | Driving Bitcoin across the African continent",
      fr: "Sats On The Road | Le Bitcoin à travers le continent africain",
    },
    desc: {
      en: "Sats On The Road is a grassroots Bitcoin road trip across Africa, onboarding people to non-custodial wallets and real merchant payments, village by village.",
      fr: "Sats On The Road est un périple Bitcoin de terrain à travers l'Afrique de l'Ouest : portefeuilles auto-hébergés et vrais paiements chez les commerçants, village par village.",
    },
  };

  function norm(s) {
    return s
      .replace(/\s+/g, " ")
      .trim()
      .replace(/[‐‑‒–-]/g, "-")
      .replace(/[‘’′]/g, "'")
      .replace(/[“”]/g, '"');
  }

  const cache = new WeakMap();

  function walk(toFr) {
    const rich = RICH.map((r) => document.querySelector(r.sel)).filter(Boolean);
    const tw = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
      acceptNode(n) {
        const p = n.parentElement;
        if (!p) return NodeFilter.FILTER_REJECT;
        if (p.closest("script,style,code,svg")) return NodeFilter.FILTER_REJECT;
        for (const el of rich) if (el.contains(p)) return NodeFilter.FILTER_REJECT;
        if (!n.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      },
    });
    const nodes = [];
    while (tw.nextNode()) nodes.push(tw.currentNode);
    nodes.forEach((n) => {
      if (!cache.has(n)) cache.set(n, n.nodeValue);
      const orig = cache.get(n);
      if (toFr) {
        const fr = FR[norm(orig)];
        if (fr) {
          const lead = orig.match(/^\s*/)[0];
          const trail = orig.match(/\s*$/)[0];
          n.nodeValue = lead + fr + trail;
        }
      } else {
        n.nodeValue = orig;
      }
    });
  }

  function applyRich(toFr) {
    RICH.forEach((r) => {
      const el = document.querySelector(r.sel);
      if (el) el.innerHTML = toFr ? r.fr : r.en;
    });
  }
  function applyAttr(toFr) {
    ATTR.forEach((a) => {
      document.querySelectorAll(a.sel).forEach((el) => el.setAttribute(a.attr, toFr ? a.fr : a.en));
    });
  }
  function applyMeta(toFr) {
    document.documentElement.lang = toFr ? "fr" : "en";
    if (document.documentElement.getAttribute("data-i18n-meta") === "off") return;
    // Per-page meta is injected as window.SOTR_META by the build; fall back to META.
    const M = JSON.parse(document.getElementById("pageMeta")?.textContent || "null") || META;
    document.title = toFr ? M.title.fr : M.title.en;
    const d = document.querySelector('meta[name="description"]');
    if (d) d.setAttribute("content", toFr ? M.desc.fr : M.desc.en);
  }

  function apply(lang) {
    const toFr = lang === "fr";
    applyRich(toFr);
    walk(toFr);
    applyAttr(toFr);
    applyMeta(toFr);
    window.__sotrLang = lang;
    const btn = document.getElementById("langToggle");
    if (btn) {
      btn.textContent = toFr ? "EN" : "FR";
      btn.setAttribute("aria-label", toFr ? "EN — Passer en anglais" : "FR — Switch to French");
    }
  }

  function detect() {
    // Explicit language links must win over a previous browser preference.
    const requested = new URLSearchParams(location.search).get("lang");
    if (requested === "fr" || requested === "en") return requested;
    try {
      const s = localStorage.getItem("sotr-lang");
      if (s === "fr" || s === "en") return s;
    } catch (e) {}
    const q = new URLSearchParams(location.search).get("lang");
    if (q === "fr" || q === "en") return q;
    if ((navigator.language || "").toLowerCase().startsWith("fr")) return "fr";
    return "en";
  }

  function setLang(lang, save) {
    apply(lang);
    if (save) {
      try { localStorage.setItem("sotr-lang", lang); } catch (e) {}
      const u = new URL(location.href);
      if (lang === "fr") u.searchParams.set("lang", "fr");
      else u.searchParams.delete("lang");
      history.replaceState({}, "", u);
    }
  }

  function init() {
    const initial = detect();
    if (initial === "fr") apply("fr");
    else apply("en");
    const btn = document.getElementById("langToggle");
    if (btn) btn.addEventListener("click", () => setLang(window.__sotrLang === "fr" ? "en" : "fr", true));
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
