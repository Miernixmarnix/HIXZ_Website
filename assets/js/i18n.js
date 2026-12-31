/* HIXZ language switcher — English (default) · Español · Papiamento · Nederlands
   How it works:
   - The English text stays in the HTML (Google and visitors without JavaScript see English).
   - This script swaps each piece of visible text for its translation from HIXZ_I18N below.
   - Text without a translation simply stays in English, so editing a page never breaks it.
     To translate new text: add a line to HIXZ_I18N with the exact English text as the key.
   - First visit: the language comes from the visitor's device settings (es / pap / nl), otherwise English.
     After they pick one in the switcher, that choice is remembered (localStorage "hixz_lang").
   - Dates like "Saturday, January 2" are translated automatically (days + months), so new hike dates need no work. */
/* ---------- Translations: "English text": [Español, Papiamento, Nederlands] ---------- */
window.HIXZ_I18N = {
	"BOOK NOW": [
		"RESERVA AHORA",
		"RESERVA AWOR",
		"BOEK NU"
	],
	"Menu": [
		"Menú",
		"Menu",
		"Menu"
	],
	"Home": [
		"Inicio",
		"Inicio",
		"Home"
	],
	"Explore Tours": [
		"Ver tours",
		"Mira tours",
		"Bekijk tours"
	],
	"Photo Gallery": [
		"Galería de fotos",
		"Galeria di potret",
		"Fotogalerij"
	],
	"About Me": [
		"Sobre mí",
		"Tocante mi",
		"Over mij"
	],
	"Contact Me": [
		"Contáctame",
		"Contacta mi",
		"Neem contact op"
	],
	"Loading": [
		"Cargando",
		"Cargando",
		"Laden"
	],
	"Call or WhatsApp": [
		"Llama o escribe por WhatsApp",
		"Yama of WhatsApp",
		"Bel of WhatsApp"
	],
	"Email": [
		"Correo",
		"Email",
		"E-mail"
	],
	"Built by Marnix van Pelt": [
		"Hecho por Marnix van Pelt",
		"Traha pa Marnix van Pelt",
		"Gemaakt door Marnix van Pelt"
	],
	"HIXZ Logo": [
		"Logo de HIXZ",
		"Logo di HIXZ",
		"HIXZ-logo"
	],
	"HIXZ on YouTube": [
		"HIXZ en YouTube",
		"HIXZ riba YouTube",
		"HIXZ op YouTube"
	],
	"HIXZ on Instagram": [
		"HIXZ en Instagram",
		"HIXZ riba Instagram",
		"HIXZ op Instagram"
	],
	"HIXZ on TikTok": [
		"HIXZ en TikTok",
		"HIXZ riba TikTok",
		"HIXZ op TikTok"
	],
	"Call HIXZ at +297 661 6966": [
		"Llama a HIXZ al +297 661 6966",
		"Yama HIXZ na +297 661 6966",
		"Bel HIXZ op +297 661 6966"
	],
	"Email HIXZ": [
		"Escribe a HIXZ por correo",
		"Manda HIXZ un email",
		"Mail HIXZ"
	],
	"Close": [
		"Cerrar",
		"Cera",
		"Sluiten"
	],
	"HIXZ - Aruba Guided Hikes": [
		"HIXZ - Caminatas guiadas en Aruba",
		"HIXZ - Caminata cu guia na Aruba",
		"HIXZ - Begeleide wandelingen op Aruba"
	],
	"Guided Hikes, Island Exploration, and Professional Adventure Filming.": [
		"Caminatas guiadas, exploración de la isla y filmación profesional de aventuras.",
		"Caminata cu guia, exploracion di e isla y filmacion profesional di aventura.",
		"Begeleide wandelingen, eilandverkenning en professionele avonturenfilms."
	],
	"Let's hit the trails and capture the best of Aruba.": [
		"Salgamos a los senderos y capturemos lo mejor de Aruba.",
		"Laga nos sali riba trail y captura lo mihor di Aruba.",
		"Laten we de trails op gaan en het beste van Aruba vastleggen."
	],
	"Unlock Trail Maps": [
		"Desbloquear mapas",
		"Habri mapanan di trail",
		"Ontgrendel routekaarten"
	],
	"View Secret Trails": [
		"Ver senderos secretos",
		"Mira trailnan secreto",
		"Bekijk geheime trails"
	],
	"Explore what Aruba's nature has to offer": [
		"Descubre lo que la naturaleza de Aruba tiene para ofrecer",
		"Explora loke naturalesa di Aruba tin di ofrece",
		"Ontdek wat de natuur van Aruba te bieden heeft"
	],
	"Step by step.": [
		"Paso a paso.",
		"Stap pa stap.",
		"Stap voor stap."
	],
	"I specialize in making the experience fun, and enjoyable for everyone.": [
		"Me especializo en hacer que la experiencia sea divertida y agradable para todos.",
		"Mi ta especialisa den haci e experiencia diberti y agradabel pa tur hende.",
		"Ik zorg ervoor dat de ervaring leuk en plezierig is voor iedereen."
	],
	"Those are the principles I bring to every project.": [
		"Esos son los principios que llevo a cada proyecto.",
		"Esakinan ta e principionan cu mi ta trece na cada proyecto.",
		"Dat zijn de principes die ik in elk project meeneem."
	],
	"Adventure": [
		"Aventura",
		"Aventura",
		"Avontuur"
	],
	"Nature": [
		"Naturaleza",
		"Naturalesa",
		"Natuur"
	],
	"Exploration": [
		"Exploración",
		"Exploracion",
		"Verkenning"
	],
	"Hike Aruba's own HIXZ Trail — a rugged, cactus-lined loop near Pos Chiquito that most tourists never see. Now listed on Google Maps.": [
		"Recorre el HIXZ Trail, un sendero propio de Aruba: un circuito agreste rodeado de cactus cerca de Pos Chiquito que la mayoría de los turistas nunca ve. Ya aparece en Google Maps.",
		"Camna e HIXZ Trail di Aruba mes: un rondo duro, yen di cadushi, cerca di Pos Chiquito cu mayoria turista nunca ta mira. Awor e ta riba Google Maps.",
		"Wandel Aruba's eigen HIXZ Trail: een ruige lus vol cactussen bij Pos Chiquito die de meeste toeristen nooit zien. Nu ook op Google Maps."
	],
	"See HIXZ Trail Route": [
		"Ver ruta del HIXZ Trail",
		"Mira ruta di HIXZ Trail",
		"Bekijk route HIXZ Trail"
	],
	"Hooiberg Trail": [
		"Sendero Hooiberg",
		"Trail di Hooiberg",
		"Hooiberg-trail"
	],
	"Climb the iconic stairs of this volcanic rock formation right in the middle of the island for an amazing workout and sunset views.": [
		"Sube las icónicas escaleras de esta formación de roca volcánica en pleno centro de la isla: un gran ejercicio con vistas al atardecer.",
		"Subi e trapinan famoso di e formacion di baranca volcanico aki meimei di e isla, pa un bon ehercicio y bista di ponemento di solo.",
		"Beklim de iconische trappen van deze vulkanische rotsformatie midden op het eiland: een flinke workout met uitzicht op de zonsondergang."
	],
	"See Hooiberg Route": [
		"Ver ruta de Hooiberg",
		"Mira ruta di Hooiberg",
		"Bekijk route Hooiberg"
	],
	"Balashi Gold Mine & Spanish Lagoon": [
		"Mina de oro de Balashi y Laguna Española",
		"Mina di Oro di Balashi y Spaans Lagoen",
		"Goudmijn Balashi & Spaans Lagoen"
	],
	"Hike through historic gold mill ruins and along the beautiful Spanish Lagoon.": [
		"Camina entre las históricas ruinas del molino de oro y a lo largo de la hermosa Laguna Española.",
		"Camna dor di e ruinanan historico di molina di oro y canto di e bunita Spaans Lagoen.",
		"Wandel langs historische goudmolenruïnes en de prachtige Spaans Lagoen."
	],
	"See Route": [
		"Ver ruta",
		"Mira ruta",
		"Bekijk route"
	],
	"View Map": [
		"Ver mapa",
		"Mira mapa",
		"Bekijk kaart"
	],
	"Bushiribana Loop (from Calbas)": [
		"Circuito de Bushiribana (desde Calbas)",
		"Rondo di Bushiribana (for di Calbas)",
		"Bushiribana-lus (vanaf Calbas)"
	],
	"A great loop trail starting from Calbas and heading out to the Bushiribana ruins.": [
		"Un gran sendero circular que sale de Calbas y llega a las ruinas de Bushiribana.",
		"Un bon rondo cu ta cuminsa na Calbas y ta bai te na e ruinanan di Bushiribana.",
		"Een mooie rondwandeling vanaf Calbas naar de ruïnes van Bushiribana."
	],
	"VIEW MORE TRAILS": [
		"VER MÁS SENDEROS",
		"MIRA MAS TRAIL",
		"MEER TRAILS BEKIJKEN"
	],
	"SHOW LESS": [
		"VER MENOS",
		"MIRA MENOS",
		"MINDER TONEN"
	],
	"Jamanota Trail": [
		"Sendero Jamanota",
		"Trail di Jamanota",
		"Jamanota-trail"
	],
	"Hike to the highest point in Aruba. Experience breathtaking panoramic views of the entire island from the top of this rugged loop.": [
		"Camina hasta el punto más alto de Aruba. Disfruta de impresionantes vistas panorámicas de toda la isla desde la cima de este circuito agreste.",
		"Camna te na e punto mas halto di Aruba. Disfruta di un bista panoramico spectacular di henter e isla for di riba e rondo duro aki.",
		"Wandel naar het hoogste punt van Aruba. Geniet vanaf de top van deze ruige lus van een adembenemend uitzicht over het hele eiland."
	],
	"Sign Up to Unlock": [
		"Regístrate para desbloquear",
		"Registra pa habri",
		"Meld je aan om te ontgrendelen"
	],
	"North Aruba - Sasariwichi Dunes": [
		"Norte de Aruba - Dunas de Sasariwichi",
		"Noord di Aruba - Dunanan di Sasariwichi",
		"Noord-Aruba - Duinen van Sasariwichi"
	],
	"Explore the rugged northern coast, weaving through the white sand dunes near the famous California Lighthouse.": [
		"Explora la agreste costa norte, entre las dunas de arena blanca cerca del famoso Faro California.",
		"Explora e costa nord duro, dor di e dunanan di santo blanco cerca di e famoso Vuurtoren California.",
		"Verken de ruige noordkust, slingerend door de witte zandduinen bij de beroemde California-vuurtoren."
	],
	"Alto Vista Chapel Route": [
		"Ruta de la Capilla de Alto Vista",
		"Ruta di Capilla di Alto Vista",
		"Route Alto Vista-kapel"
	],
	"Explore the scenic desert trails surrounding the historic Alto Vista Chapel.": [
		"Explora los pintorescos senderos de desierto alrededor de la histórica Capilla de Alto Vista.",
		"Explora e trailnan bunita di desierto rond di e Capilla historico di Alto Vista.",
		"Verken de schilderachtige woestijnpaden rond de historische Alto Vista-kapel."
	],
	"Ayo Rock Formations": [
		"Formaciones rocosas de Ayo",
		"Formacionnan di baranca di Ayo",
		"Rotsformaties van Ayo"
	],
	"Wander between giant boulders on paths, steps and narrow passages, past ancient Arawak rock paintings and wide views of the island.": [
		"Recorre caminos, escalones y pasajes estrechos entre rocas gigantes, junto a antiguas pinturas rupestres arawak y amplias vistas de la isla.",
		"Camna entre barancanan gigante riba caminda, trapi y pasashi smal, pasando pinturanan antiguo di indjannan Arawak y bista amplio di e isla.",
		"Dwaal tussen reusachtige rotsblokken over paden, trappen en smalle doorgangen, langs oude Arowakse rotstekeningen en weidse uitzichten over het eiland."
	],
	"Conchi Natural Pool": [
		"Piscina natural de Conchi",
		"Piscina natural di Conchi",
		"Natuurlijk zwembad Conchi"
	],
	"Discover the rugged, beautiful path leading to Aruba's famous Natural Pool.": [
		"Descubre el camino agreste y hermoso que lleva a la famosa piscina natural de Aruba.",
		"Descubri e caminda duro y bunita cu ta hiba na e famoso Piscina Natural di Aruba.",
		"Ontdek het ruige, prachtige pad naar Aruba's beroemde natuurlijke zwembad."
	],
	"Dos Playa Route": [
		"Ruta de Dos Playa",
		"Ruta di Dos Playa",
		"Route Dos Playa"
	],
	"Experience the dramatic coastline and crashing ocean waves of Dos Playa.": [
		"Vive la espectacular costa y las olas rompientes de Dos Playa.",
		"Biba e costa spectacular y e olanan di laman cu ta bati na Dos Playa.",
		"Beleef de spectaculaire kustlijn en de beukende golven van Dos Playa."
	],
	"Bushiribana to Malmok Beach": [
		"De Bushiribana a Playa Malmok",
		"For di Bushiribana te Malmok Beach",
		"Van Bushiribana naar Malmok Beach"
	],
	"A stunning coastal hike connecting the gold mill ruins directly to Malmok Beach.": [
		"Una impresionante caminata costera que conecta las ruinas del molino de oro directamente con Playa Malmok.",
		"Un caminata spectacular canto di costa cu ta conecta e ruinanan di molina di oro directamente cu Malmok Beach.",
		"Een prachtige kustwandeling van de goudmolenruïnes rechtstreeks naar Malmok Beach."
	],
	"See Jamanota Route": [
		"Ver ruta de Jamanota",
		"Mira ruta di Jamanota",
		"Bekijk route Jamanota"
	],
	"See Dunes Route": [
		"Ver ruta de las dunas",
		"Mira ruta di e dunanan",
		"Bekijk duinroute"
	],
	"See Ayo Route": [
		"Ver ruta de Ayo",
		"Mira ruta di Ayo",
		"Bekijk route Ayo"
	],
	"VIP Unlocked": [
		"VIP desbloqueado",
		"VIP habri",
		"VIP ontgrendeld"
	],
	"MY FILMING PORTFOLIO": [
		"MI PORTAFOLIO DE FILMACIÓN",
		"MI PORTAFOLIO DI FILMACION",
		"MIJN FILMPORTFOLIO"
	],
	"HIXZ Trail - Aruba": [
		"HIXZ Trail - Aruba",
		"HIXZ Trail - Aruba",
		"HIXZ Trail - Aruba"
	],
	"Hooiberg Hiking Trail": [
		"Sendero de Hooiberg",
		"Trail di Hooiberg",
		"Wandelroute Hooiberg"
	],
	"Balashi Gold Mine Trail": [
		"Sendero de la mina de oro de Balashi",
		"Trail di Mina di Oro di Balashi",
		"Route goudmijn Balashi"
	],
	"Bushiribana from Calbas": [
		"Bushiribana desde Calbas",
		"Bushiribana for di Calbas",
		"Bushiribana vanaf Calbas"
	],
	"Cactus and rocks above the hills of Arikok on the Jamanota trail": [
		"Cactus y rocas sobre las colinas de Arikok en el sendero Jamanota",
		"Cadushi y baranca riba e cerunan di Arikok na e trail di Jamanota",
		"Cactussen en rotsen boven de heuvels van Arikok op de Jamanota-trail"
	],
	"Waves crashing against the rocky north coast near Sasariwichi": [
		"Olas rompiendo contra la rocosa costa norte cerca de Sasariwichi",
		"Olanan ta bati contra e costa nord yen di baranca cerca di Sasariwichi",
		"Golven beuken tegen de rotsachtige noordkust bij Sasariwichi"
	],
	"Alto Vista Chapel Trail": [
		"Sendero de la Capilla de Alto Vista",
		"Trail di Capilla di Alto Vista",
		"Route Alto Vista-kapel"
	],
	"Sunlit weathered rock at the Ayo Rock Formations": [
		"Roca erosionada iluminada por el sol en las formaciones rocosas de Ayo",
		"Baranca gasta den solo na e formacionnan di baranca di Ayo",
		"Verweerde rots in de zon bij de rotsformaties van Ayo"
	],
	"Blue Aruban whiptail lizard on the rocks along the Dos Playa route": [
		"Lagartija azul de Aruba sobre las rocas de la ruta de Dos Playa",
		"Blauwchi riba e barancanan na e ruta di Dos Playa",
		"Blauwe Arubaanse renhagedis op de rotsen langs de Dos Playa-route"
	],
	"Bushiribana to Malmok": [
		"De Bushiribana a Malmok",
		"For di Bushiribana te Malmok",
		"Van Bushiribana naar Malmok"
	],
	"Sign up to unlock secret trails": [
		"Regístrate para desbloquear los senderos secretos",
		"Registra pa habri e trailnan secreto",
		"Meld je aan om de geheime trails te ontgrendelen"
	],
	"Free · Limited Access": [
		"Gratis · Acceso limitado",
		"Gratis · Acceso limita",
		"Gratis · Beperkte toegang"
	],
	"Aruba's Secret Hiking Routes": [
		"Las rutas secretas de senderismo de Aruba",
		"E rutanan secreto di caminata di Aruba",
		"De geheime wandelroutes van Aruba"
	],
	"Drop your email to unlock all trail maps. No spam — just the routes most tourists never find.": [
		"Deja tu correo para desbloquear todos los mapas. Sin spam, solo las rutas que la mayoría de los turistas nunca encuentra.",
		"Laga bo email pa habri tur mapa di trail. Ningun spam — solamente e rutanan cu mayoria turista nunca ta haya.",
		"Laat je e-mail achter om alle routekaarten te ontgrendelen. Geen spam — alleen de routes die de meeste toeristen nooit vinden."
	],
	"Your email address": [
		"Tu correo electrónico",
		"Bo email",
		"Je e-mailadres"
	],
	"Unlock Now": [
		"Desbloquear ahora",
		"Habri awor",
		"Nu ontgrendelen"
	],
	"We won't send spam. Unsubscribe anytime.": [
		"No enviamos spam. Puedes darte de baja cuando quieras.",
		"Nos no ta manda spam. Bo por stop ki ora cu bo kier.",
		"We sturen geen spam. Je kunt je altijd afmelden."
	],
	"You're In!": [
		"¡Ya estás dentro!",
		"Bo ta aden!",
		"Je bent binnen!"
	],
	"Unlocking your secret trails…": [
		"Desbloqueando tus senderos secretos…",
		"Habriendo bo trailnan secreto…",
		"Je geheime trails worden ontgrendeld…"
	],
	"Something went wrong. Please try again.": [
		"Algo salió mal. Inténtalo de nuevo.",
		"Algo a bai robes. Purba atrobe por fabor.",
		"Er ging iets mis. Probeer het opnieuw."
	],
	"Please enter a valid email address, like name@example.com.": [
		"Introduce un correo válido, por ejemplo nombre@ejemplo.com.",
		"Por fabor pone un email valido, manera nomber@ehempel.com.",
		"Vul een geldig e-mailadres in, bijvoorbeeld naam@voorbeeld.com."
	],
	"That email could not be added. Please check it and try again.": [
		"No se pudo añadir ese correo. Revísalo e inténtalo de nuevo.",
		"No por a agrega e email ei. Check e y purba atrobe.",
		"Dat e-mailadres kon niet worden toegevoegd. Controleer het en probeer het opnieuw."
	],
	"Connection problem. Please check your internet and try again.": [
		"Problema de conexión. Revisa tu internet e inténtalo de nuevo.",
		"Problema di conexion. Check bo internet y purba atrobe.",
		"Verbindingsprobleem. Controleer je internet en probeer het opnieuw."
	],
	"HIXZ VIP": [
		"HIXZ VIP",
		"HIXZ VIP",
		"HIXZ VIP"
	],
	"Unlocked Trails - HIXZ": [
		"Senderos desbloqueados - HIXZ",
		"Trailnan habri - HIXZ",
		"Ontgrendelde trails - HIXZ"
	],
	"Book a Guided Hike in Aruba - HIXZ": [
		"Reserva una caminata guiada en Aruba - HIXZ",
		"Reserva un caminata cu guia na Aruba - HIXZ",
		"Boek een begeleide wandeling op Aruba - HIXZ"
	],
	"← BACK TO TRAILS": [
		"← VOLVER A LOS SENDEROS",
		"← BAI BEK NA E TRAILNAN",
		"← TERUG NAAR DE TRAILS"
	],
	"Aruba Adventures & Filming Hub": [
		"Aventuras y filmación en Aruba",
		"Aventura y filmacion na Aruba",
		"Avonturen & films op Aruba"
	],
	"I am Marnix van Pelt, your guide to Aruba's best-kept secrets. I lead group hikes through the island's most rugged and majestic trails, specializing in making hiking and swimming adventures fun, safe, and unforgettable for everyone.": [
		"Soy Marnix van Pelt, tu guía hacia los secretos mejor guardados de Aruba. Dirijo caminatas en grupo por los senderos más agrestes e impresionantes de la isla, y me especializo en que las aventuras de senderismo y natación sean divertidas, seguras e inolvidables para todos.",
		"Mi ta Marnix van Pelt, bo guia pa e secretonan mihor warda di Aruba. Mi ta guia caminata na grupo riba e trailnan mas duro y majestuoso di e isla, y mi ta especialisa den haci aventuranan di camna y landa diberti, sigur y inolvidabel pa tur hende.",
		"Ik ben Marnix van Pelt, je gids naar de best bewaarde geheimen van Aruba. Ik leid groepswandelingen over de ruigste en mooiste trails van het eiland en zorg ervoor dat wandel- en zwemavonturen leuk, veilig en onvergetelijk zijn voor iedereen."
	],
	"While most visitors stick to the crowded hotel beaches, I built HIXZ to show you the wild desert-meets-the-sea side of the island. But I don't just guide — I film.": [
		"Mientras la mayoría de los visitantes se queda en las concurridas playas de los hoteles, creé HIXZ para mostrarte el lado salvaje de la isla, donde el desierto se encuentra con el mar. Pero no solo guío: también filmo.",
		"Mientras cu mayoria bishitante ta keda na e playanan yen di hotel, mi a traha HIXZ pa mustra bo e banda salvahe di e isla, unda desierto ta topa cu laman. Pero mi no ta djis guia — mi ta filma tambe.",
		"Terwijl de meeste bezoekers op de drukke hotelstranden blijven, heb ik HIXZ opgezet om je de wilde kant van het eiland te laten zien, waar de woestijn de zee ontmoet. Maar ik gids niet alleen — ik film ook."
	],
	"Using a DJI Osmo Action 5 and professional audio, I capture your entire adventure, providing you with fully edited, color-graded footage ready for TikTok and Instagram. Leave the island with an amazing experience and the exact content you need to remember it by.": [
		"Con una DJI Osmo Action 5 y audio profesional, grabo toda tu aventura y te entrego un video completamente editado y con corrección de color, listo para TikTok e Instagram. Llévate de la isla una experiencia increíble y justo el contenido que necesitas para recordarla.",
		"Cu un DJI Osmo Action 5 y audio profesional, mi ta graba henter bo aventura y entrega bo video completamente edita y cu color corregi, cla pa TikTok y Instagram. Bai for di e isla cu un experiencia increibel y e contenido exacto cu bo mester pa corda e.",
		"Met een DJI Osmo Action 5 en professionele audio leg ik je hele avontuur vast en krijg je volledig gemonteerde, kleurgecorrigeerde beelden, klaar voor TikTok en Instagram. Verlaat het eiland met een geweldige ervaring en precies de content om die te onthouden."
	],
	"Official Red Cross Certified First Aid Responder (View Certificate)": [
		"Socorrista oficial certificado por la Cruz Roja (ver certificado)",
		"Socorista oficial certifica pa Cruz Cora (mira certificado)",
		"Officieel Rode Kruis-gecertificeerd EHBO'er (bekijk certificaat)"
	],
	"view available packages": [
		"ver paquetes disponibles",
		"mira paketenan disponibel",
		"bekijk beschikbare pakketten"
	],
	"ARUBA FUN FACTS: THE WILD SIDE": [
		"DATOS CURIOSOS DE ARUBA: EL LADO SALVAJE",
		"DATONAN DIBERTI DI ARUBA: E BANDA SALVAHE",
		"LEUKE WEETJES OVER ARUBA: DE WILDE KANT"
	],
	"A few things most visitors never learn about this island and this sea:": [
		"Algunas cosas que la mayoría de los visitantes nunca aprende sobre esta isla y este mar:",
		"Algun cos cu mayoria bishitante nunca ta siña tocante e isla aki y e laman aki:",
		"Een paar dingen die de meeste bezoekers nooit leren over dit eiland en deze zee:"
	],
	"Our own language:": [
		"Nuestro propio idioma:",
		"Nos mes idioma:",
		"Onze eigen taal:"
	],
	"Papiamento has been an official language of Aruba since 2003. It grew out of old Portuguese with Dutch, Spanish and West African roots, and around 350,000 people speak it across Aruba, Bonaire and Curaçao.": [
		"El papiamento es idioma oficial de Aruba desde 2003. Surgió del portugués antiguo con raíces neerlandesas, españolas y de África occidental, y lo hablan unas 350.000 personas en Aruba, Bonaire y Curazao.",
		"Papiamento ta un idioma oficial di Aruba desde 2003. E a nace for di portugues antiguo cu rais hulandes, spaño y di Africa Oeste, y rond di 350.000 hende ta papi'e na Aruba, Bonaire y Corsou.",
		"Papiamento is sinds 2003 een officiële taal van Aruba. Het ontstond uit oud-Portugees met Nederlandse, Spaanse en West-Afrikaanse wortels, en zo'n 350.000 mensen spreken het op Aruba, Bonaire en Curaçao."
	],
	"Below the hurricane belt:": [
		"Debajo del cinturón de huracanes:",
		"Bou di e cinturon di orcan:",
		"Onder de orkaangordel:"
	],
	"Aruba sits far enough south that direct hurricane hits are rare, which is why the trails stay walkable year-round while much of the Caribbean waits out storm season.": [
		"Aruba está lo bastante al sur como para que los impactos directos de huracanes sean raros, por eso los senderos se pueden recorrer todo el año mientras gran parte del Caribe espera a que pase la temporada de tormentas.",
		"Aruba ta keda suficiente pa zuid pa cu orcan ta pega direct masha poco biaha, p'esey e trailnan ta keda camnabel henter aña mientras gran parti di Caribe ta warda e temporada di tormenta pasa.",
		"Aruba ligt zo ver naar het zuiden dat een directe treffer van een orkaan zeldzaam is. Daarom zijn de trails het hele jaar door te bewandelen, terwijl een groot deel van het Caribisch gebied het stormseizoen moet afwachten."
	],
	"A desert in the Caribbean:": [
		"Un desierto en el Caribe:",
		"Un desierto den Caribe:",
		"Een woestijn in het Caribisch gebied:"
	],
	"Forget rainforest. Aruba is dry and cactus country, and in the countryside you'll still see fences made of living cactus planted in a row.": [
		"Olvida la selva tropical. Aruba es tierra seca y de cactus, y en el campo todavía verás cercas hechas de cactus vivos plantados en fila.",
		"Lubida mondi tropical. Aruba ta un pais seco y di cadushi, y den cunucu bo ta mira ainda trankeranan di cadushi bibo planta na rij.",
		"Vergeet het regenwoud. Aruba is droog cactusland, en op het platteland zie je nog steeds hekken van levende cactussen die op een rij zijn geplant."
	],
	"Aloe island:": [
		"La isla del aloe:",
		"Isla di aloe:",
		"Aloë-eiland:"
	],
	"Aloe has been farmed and processed here since the 1800s, and Aruba Aloe has been making products since 1890, which makes it one of the oldest aloe companies anywhere.": [
		"El aloe se cultiva y se procesa aquí desde el siglo XIX, y Aruba Aloe elabora productos desde 1890, lo que la convierte en una de las empresas de aloe más antiguas del mundo.",
		"Aloe ta ser cultiva y procesa aki desde siglo 19, y Aruba Aloe ta traha productonan desde 1890, loke ta haci'e un di e compañianan di aloe mas bieuw na mundo.",
		"Aloë wordt hier al sinds de 19e eeuw verbouwd en verwerkt, en Aruba Aloe maakt al sinds 1890 producten. Daarmee is het een van de oudste aloëbedrijven ter wereld."
	],
	"AVAILABLE PACKAGES": [
		"PAQUETES DISPONIBLES",
		"PAKETENAN DISPONIBEL",
		"BESCHIKBARE PAKKETTEN"
	],
	"Guided Group Hike · Filmed · 8 Spots Only": [
		"Caminata guiada en grupo · Filmada · Solo 8 plazas",
		"Caminata na grupo cu guia · Filma · Solamente 8 lugar",
		"Begeleide groepswandeling · Gefilmd · Slechts 8 plekken"
	],
	"USD per person": [
		"USD por persona",
		"USD pa persona",
		"USD per persoon"
	],
	"BOOK YOUR SPOT": [
		"RESERVA TU PLAZA",
		"RESERVA BO LUGAR",
		"RESERVEER JE PLEK"
	],
	"New dates coming soon - message me on WhatsApp": [
		"Nuevas fechas pronto - escríbeme por WhatsApp",
		"Fecha nobo ta bini pronto - manda mi un mensahe riba WhatsApp",
		"Binnenkort nieuwe data - stuur me een bericht op WhatsApp"
	],
	"Show details": [
		"Ver detalles",
		"Mira detaye",
		"Details tonen"
	],
	"Hide details": [
		"Ocultar detalles",
		"Sconde detaye",
		"Details verbergen"
	],
	"A sunrise hike through a piece of Aruba's gold rush history. We start at the stone ruins of the old Balashi gold mill and follow the trail to the Spanish Lagoon (Spaans Lagoen), one of the calmest, greenest corners of the island. We go at first light so we're done before the heat, at a relaxed pace as one small group.": [
		"Una caminata al amanecer por un pedazo de la historia de la fiebre del oro en Aruba. Empezamos en las ruinas de piedra del antiguo molino de oro de Balashi y seguimos el sendero hasta la Laguna Española (Spaans Lagoen), uno de los rincones más tranquilos y verdes de la isla. Salimos con la primera luz para terminar antes del calor, a un ritmo tranquilo y como un grupo pequeño.",
		"Un caminata ora solo ta sali, dor di un pida historia di e tempo di oro na Aruba. Nos ta cuminsa na e ruinanan di piedra di e bieuw molina di oro di Balashi y sigui e trail te na Spaans Lagoen, un di e huki mas trankil y mas berde di e isla. Nos ta sali cu e prome luz pa nos caba prome cu e calor, na un paso trankil como un grupo chikito.",
		"Een wandeling bij zonsopgang door een stukje van Aruba's goudkoortsgeschiedenis. We beginnen bij de stenen ruïnes van de oude goudmolen van Balashi en volgen de trail naar het Spaans Lagoen, een van de rustigste en groenste plekjes van het eiland. We vertrekken bij het eerste licht, zodat we klaar zijn voor de hitte, in een rustig tempo als één kleine groep."
	],
	"Price:": [
		"Precio:",
		"Precio:",
		"Prijs:"
	],
	"$25 USD per person. Message me on WhatsApp to book your spot, and I'll send the Arubabank payment details privately — your spot is confirmed once I receive the payment screenshot.": [
		"$25 USD por persona. Escríbeme por WhatsApp para reservar tu plaza y te enviaré en privado los datos de pago de Arubabank; tu plaza queda confirmada cuando reciba la captura del pago.",
		"$25 USD pa persona. Manda mi un mensahe riba WhatsApp pa reserva bo lugar, y lo mi manda bo e detayenan di pago di Arubabank na priva — bo lugar ta confirma ora mi ricibi e screenshot di e pago.",
		"$25 USD per persoon. Stuur me een bericht op WhatsApp om je plek te reserveren, dan stuur ik je privé de Arubabank-betaalgegevens — je plek is bevestigd zodra ik de screenshot van de betaling ontvang."
	],
	"Filmed hike:": [
		"Caminata filmada:",
		"Caminata filma:",
		"Gefilmde wandeling:"
	],
	"I film the hike on a DJI Osmo Action 5 and the footage goes out on HIXZ social media and YouTube. Joining means you are fine with appearing in that footage. Under 18s need a parent or guardian to agree as well.": [
		"Filmo la caminata con una DJI Osmo Action 5 y el video se publica en las redes sociales y el YouTube de HIXZ. Al unirte aceptas aparecer en ese video. Los menores de 18 años también necesitan el permiso de un padre, madre o tutor.",
		"Mi ta filma e caminata cu un DJI Osmo Action 5 y e video ta sali riba social media y YouTube di HIXZ. Si bo uni, bo ta di acuerdo pa sali den e video ei. Esnan bou di 18 aña mester tin permiso di un mayor of tutor tambe.",
		"Ik film de wandeling met een DJI Osmo Action 5 en de beelden verschijnen op de sociale media en het YouTube-kanaal van HIXZ. Als je meedoet, ga je ermee akkoord dat je in die beelden te zien bent. Deelnemers onder de 18 hebben ook toestemming van een ouder of voogd nodig."
	],
	"Bring:": [
		"Trae:",
		"Trece:",
		"Neem mee:"
	],
	"at least 1 litre of water and closed shoes with grip — no flip-flops, no sandals. A cap and sunscreen are a good idea too.": [
		"al menos 1 litro de agua y zapatos cerrados con buen agarre: nada de chanclas ni sandalias. Una gorra y protector solar también son buena idea.",
		"por lo menos 1 liter di awa y zapato cera cu bon grip — ningun slipper, ningun sandalia. Un pet y sunscreen ta un bon idea tambe.",
		"minstens 1 liter water en dichte schoenen met grip — geen slippers, geen sandalen. Een pet en zonnebrand zijn ook een goed idee."
	],
	"📍 Meeting point on Google Maps — Balashi Gold Mill Ruins": [
		"📍 Punto de encuentro en Google Maps — Ruinas del molino de oro de Balashi",
		"📍 Lugar di encuentro riba Google Maps — Ruinanan di Molina di Oro di Balashi",
		"📍 Verzamelpunt op Google Maps — Ruïnes goudmolen Balashi"
	],
	"Date": [
		"Fecha",
		"Fecha",
		"Datum"
	],
	"Start Time": [
		"Hora de inicio",
		"Ora di cuminsa",
		"Starttijd"
	],
	"6:30 AM sharp": [
		"6:30 AM en punto",
		"6:30 AM en punto",
		"Stipt 6:30 uur"
	],
	"Duration": [
		"Duración",
		"Duracion",
		"Duur"
	],
	"About 2 hours · 6:30 – 8:30 AM": [
		"Unas 2 horas · 6:30 – 8:30 AM",
		"Rond di 2 ora · 6:30 – 8:30 AM",
		"Ongeveer 2 uur · 6:30 – 8:30 uur"
	],
	"Meeting Point": [
		"Punto de encuentro",
		"Lugar di encuentro",
		"Verzamelpunt"
	],
	"Balashi Gold Mill Ruins (start of the trail)": [
		"Ruinas del molino de oro de Balashi (inicio del sendero)",
		"Ruinanan di Molina di Oro di Balashi (cuminsamento di e trail)",
		"Ruïnes goudmolen Balashi (begin van de trail)"
	],
	"Age Requirement": [
		"Edad mínima",
		"Edad minimo",
		"Leeftijd"
	],
	"16 and up only": [
		"Solo a partir de 16 años",
		"Solamente for di 16 aña",
		"Alleen vanaf 16 jaar"
	],
	"Water": [
		"Agua",
		"Awa",
		"Water"
	],
	"Bring at least 1 litre": [
		"Trae al menos 1 litro",
		"Trece por lo menos 1 liter",
		"Neem minstens 1 liter mee"
	],
	"What's Included": [
		"Qué incluye",
		"Kiko ta incluido",
		"Inbegrepen"
	],
	"Expert local guide (trail-tested route)": [
		"Guía local experto (ruta probada)",
		"Guia local experto (ruta purba)",
		"Deskundige lokale gids (geteste route)"
	],
	"Your own photos and clips from the hike, sent afterwards": [
		"Tus propias fotos y clips de la caminata, enviados después",
		"Bo mes potret y clipnan di e caminata, manda despues",
		"Je eigen foto's en clips van de wandeling, achteraf toegestuurd"
	],
	"Red Cross certified first aid on-trail": [
		"Primeros auxilios certificados por la Cruz Roja en el sendero",
		"Prome yudansa certifica pa Cruz Cora riba trail",
		"Rode Kruis-gecertificeerde EHBO onderweg"
	],
	"Small group — personal experience": [
		"Grupo pequeño — experiencia personal",
		"Grupo chikito — experiencia personal",
		"Kleine groep — persoonlijke ervaring"
	],
	"⚡ 8 spots only — message to book yours. Be there 6:15 AM, we walk at 6:30 AM sharp.": [
		"⚡ Solo 8 plazas — escríbeme para reservar la tuya. Llega a las 6:15 AM, salimos a las 6:30 AM en punto.",
		"⚡ Solamente 8 lugar — manda un mensahe pa reserva di bo. Sea aya 6:15 AM, nos ta cuminsa camna 6:30 AM en punto.",
		"⚡ Slechts 8 plekken — stuur een bericht om de jouwe te reserveren. Wees er om 6:15 uur, we lopen stipt om 6:30 uur."
	],
	"PACKAGES COMING SOON": [
		"PAQUETES PRÓXIMAMENTE",
		"PAKETENAN TA BINI PRONTO",
		"PAKKETTEN BINNENKORT"
	],
	"New hikes are being planned for the upcoming season. Whether it's a rugged coastal trail or a mangrove adventure — something great is coming.": [
		"Se están planeando nuevas caminatas para la próxima temporada. Ya sea un sendero costero agreste o una aventura en los manglares, algo genial está por llegar.",
		"Caminatanan nobo ta wordo planea pa e temporada cu ta bini. Sea un trail duro canto di costa of un aventura den mangel — algo grandioso ta bini.",
		"Er worden nieuwe wandelingen gepland voor het komende seizoen. Of het nu een ruige kusttrail is of een mangrove-avontuur — er komt iets moois aan."
	],
	"Want to request a private hike or be notified first?": [
		"¿Quieres pedir una caminata privada o enterarte primero?",
		"Bo kier pidi un caminata priva of ta e prome cu sa?",
		"Wil je een privéwandeling aanvragen of als eerste op de hoogte zijn?"
	],
	"CONTACT ME": [
		"CONTÁCTAME",
		"CONTACTA MI",
		"NEEM CONTACT OP"
	],
	"How booking works": [
		"Cómo funciona la reserva",
		"Con reservacion ta funciona",
		"Zo werkt boeken"
	],
	"Message via WhatsApp to claim your spot": [
		"Escríbeme por WhatsApp para reservar tu plaza",
		"Manda un mensahe riba WhatsApp pa reserva bo lugar",
		"Stuur een bericht via WhatsApp om je plek te reserveren"
	],
	"Receive Arubabank payment details privately": [
		"Recibe en privado los datos de pago de Arubabank",
		"Ricibi e detayenan di pago di Arubabank na priva",
		"Ontvang privé de Arubabank-betaalgegevens"
	],
	"Send payment screenshot — you're confirmed!": [
		"Envía la captura del pago y ¡quedas confirmado!",
		"Manda e screenshot di pago — bo ta confirma!",
		"Stuur de screenshot van je betaling — je bent bevestigd!"
	],
	"Before you join": [
		"Antes de unirte",
		"Prome cu bo uni",
		"Voordat je meedoet"
	],
	"All participants must complete the HIXZ participant waiver before joining a hike. It covers safety, medical disclosure, and photo consent — takes about 2 minutes.": [
		"Todos los participantes deben completar la exención de responsabilidad de HIXZ antes de unirse a una caminata. Cubre seguridad, información médica y consentimiento de fotos, y toma unos 2 minutos.",
		"Tur participante mester yena e waiver di participante di HIXZ prome cu nan uni un caminata. E ta cubri siguridad, informacion medico y permiso pa potret — e ta tuma rond di 2 minuut.",
		"Alle deelnemers moeten het HIXZ-deelnemersformulier (waiver) invullen voordat ze meegaan. Het gaat over veiligheid, medische informatie en toestemming voor foto's — duurt ongeveer 2 minuten."
	],
	"✍ SIGN THE WAIVER": [
		"✍ FIRMA LA EXENCIÓN",
		"✍ FIRMA E WAIVER",
		"✍ ONDERTEKEN DE WAIVER"
	],
	"Page 1 of 2": [
		"Página 1 de 2",
		"Pagina 1 di 2",
		"Pagina 1 van 2"
	],
	"Page 2 of 2": [
		"Página 2 de 2",
		"Pagina 2 di 2",
		"Pagina 2 van 2"
	],
	"Balashi Gold Mine and Spanish Lagoon guided hike - Aruba": [
		"Caminata guiada a la mina de oro de Balashi y la Laguna Española - Aruba",
		"Caminata cu guia na Mina di Oro di Balashi y Spaans Lagoen - Aruba",
		"Begeleide wandeling goudmijn Balashi en Spaans Lagoen - Aruba"
	],
	"HIXZ group hike at the Natural Bridge, Aruba": [
		"Caminata en grupo de HIXZ en el Puente Natural, Aruba",
		"Caminata na grupo di HIXZ na Natural Bridge, Aruba",
		"HIXZ-groepswandeling bij de Natural Bridge, Aruba"
	],
	"Red Cross Certificate": [
		"Certificado de la Cruz Roja",
		"Certificado di Cruz Cora",
		"Rode Kruis-certificaat"
	],
	"Red Cross First Aid Certificate - Page 1": [
		"Certificado de primeros auxilios de la Cruz Roja - Página 1",
		"Certificado di prome yudansa di Cruz Cora - Pagina 1",
		"EHBO-certificaat Rode Kruis - Pagina 1"
	],
	"Red Cross First Aid Certificate - Page 2": [
		"Certificado de primeros auxilios de la Cruz Roja - Página 2",
		"Certificado di prome yudansa di Cruz Cora - Pagina 2",
		"EHBO-certificaat Rode Kruis - Pagina 2"
	],
	"Latest on YouTube": ["Lo último en YouTube", "Lo ultimo riba YouTube", "Nieuw op YouTube"],
	"Sunlight Pours Into Quadirikiri Cave": ["La luz del sol entra en la cueva de Quadirikiri", "Luz di solo ta drenta Cueba di Quadirikiri", "Zonlicht stroomt de Quadirikiri-grot in"],
	"A day out with friends, not one of my tours: we explored Quadirikiri and Fontein Cave in Arikok National Park, where sunbeams pour in through holes in the cave ceiling. Shot on my DJI Osmo Action 5 — the same cinematic style of footage every HIXZ hike comes with.": ["Un día con amigos, no uno de mis tours: exploramos las cuevas de Quadirikiri y Fontein en el Parque Nacional Arikok, donde rayos de sol entran por agujeros en el techo de la cueva. Grabado con mi DJI Osmo Action 5, el mismo estilo cinematográfico de video que incluye cada caminata de HIXZ.", "Un dia cu amigonan, no un di mi tours: nos a explora Cueba di Quadirikiri y Cueba di Fontein den Parke Nacional Arikok, unda rayonan di solo ta drenta dor di burachinan den dak di e cueba. Filma cu mi DJI Osmo Action 5 — e mesun estilo cinematico di video cu cada caminata di HIXZ ta trece.", "Een dagje uit met vrienden, geen van mijn tours: we verkenden de Quadirikiri- en Fontein-grot in Nationaal Park Arikok, waar zonnestralen door gaten in het grotplafond naar binnen vallen. Gefilmd met mijn DJI Osmo Action 5 — dezelfde filmische stijl van beelden die je bij elke HIXZ-wandeling krijgt."]
};

(function () {
	var LANGS = [
		{ code: 'en', short: 'EN', name: 'English' },
		{ code: 'es', short: 'ES', name: 'Español' },
		{ code: 'pap', short: 'PAP', name: 'Papiamento' },
		{ code: 'nl', short: 'NL', name: 'Nederlands' }
	];
	var IDX = { es: 0, pap: 1, nl: 2 };
	var KEY = 'hixz_lang';
	var DICT = window.HIXZ_I18N || {};

	// ---------- pick the starting language ----------
	function detect() {
		try { var saved = localStorage.getItem(KEY); if (saved && LANGS.some(function (l) { return l.code === saved; })) return saved; } catch (e) {}
		var prefs = (navigator.languages && navigator.languages.length) ? navigator.languages : [navigator.language || 'en'];
		for (var i = 0; i < prefs.length; i++) {
			var p = String(prefs[i]).toLowerCase();
			if (p.indexOf('pap') === 0) return 'pap';
			if (p.indexOf('es') === 0) return 'es';
			if (p.indexOf('nl') === 0) return 'nl';
			if (p.indexOf('en') === 0) return 'en';
		}
		return 'en';
	}
	var current = detect();

	// ---------- translation helpers ----------
	var DAYS = { Monday: ['lunes', 'diaranson', 'maandag'], Tuesday: ['martes', 'diamars', 'dinsdag'], Wednesday: ['miércoles', 'diarazon', 'woensdag'],
		Thursday: ['jueves', 'diahuebs', 'donderdag'], Friday: ['viernes', 'diabierna', 'vrijdag'], Saturday: ['sábado', 'diasabra', 'zaterdag'], Sunday: ['domingo', 'diadomingo', 'zondag'] };
	var MONTHS = { January: ['enero', 'januari', 'januari'], February: ['febrero', 'februari', 'februari'], March: ['marzo', 'maart', 'maart'], April: ['abril', 'april', 'april'],
		May: ['mayo', 'mei', 'mei'], June: ['junio', 'juni', 'juni'], July: ['julio', 'juli', 'juli'], August: ['agosto', 'augustus', 'augustus'],
		September: ['septiembre', 'september', 'september'], October: ['octubre', 'october', 'oktober'], November: ['noviembre', 'november', 'november'], December: ['diciembre', 'december', 'december'] };
	var DATE_RE = /\b(Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday), (January|February|March|April|May|June|July|August|September|October|November|December) (\d{1,2})\b/g;
	// Texts that are built from pieces (e.g. an error that includes the email service's own message)
	var PATTERNS = [
		{ re: /^That email could not be added\b/, key: 'That email could not be added. Please check it and try again.' }
	];

	function norm(s) { return s.replace(/\s+/g, ' ').trim(); }
	function translate(english, lang) {
		if (lang === 'en') return english;
		var i = IDX[lang], key = norm(english);
		if (!key) return english;
		var hit = DICT[key];
		if (!hit) {
			for (var p = 0; p < PATTERNS.length; p++) if (PATTERNS[p].re.test(key) && DICT[PATTERNS[p].key]) { hit = DICT[PATTERNS[p].key]; break; }
		}
		var out = hit && hit[i] ? hit[i] : key;
		out = out.replace(DATE_RE, function (m, d, mo, n) {
			var day = DAYS[d][i], mon = MONTHS[mo][i];
			if (lang === 'es') return day + ' ' + n + ' de ' + mon;
			if (lang === 'pap') return day + ' ' + n + ' di ' + mon;
			return day + ' ' + n + ' ' + mon;
		});
		if (out === key) return english;
		var lead = english.match(/^\s*/)[0], trail = english.match(/\s*$/)[0];
		return lead + out + trail;
	}

	// ---------- apply to the page ----------
	var ORIG = new WeakMap();      // text node -> English original
	var SET = new WeakMap();       // text node -> value we last wrote
	var ATTR_ORIG = new WeakMap(); // element -> { attr: English original }
	var ATTRS = ['placeholder', 'aria-label', 'alt', 'title'];
	var SKIP = { SCRIPT: 1, STYLE: 1, NOSCRIPT: 1, TEXTAREA: 1 };
	var titleOrig = null;

	function skipNode(n) {
		for (var p = n.parentNode; p && p.nodeType === 1; p = p.parentNode) {
			if (SKIP[p.tagName] || p.hasAttribute('data-no-translate')) return true;
		}
		return false;
	}
	function doText(n) {
		if (!/[A-Za-z]/.test(n.nodeValue) && !ORIG.has(n)) return;
		if (skipNode(n)) return;
		if (!ORIG.has(n) || SET.get(n) !== n.nodeValue) ORIG.set(n, n.nodeValue);
		var v = translate(ORIG.get(n), current);
		if (n.nodeValue !== v) n.nodeValue = v;
		SET.set(n, v);
	}
	function doAttrs(el) {
		if (el.nodeType !== 1 || SKIP[el.tagName] || el.closest('[data-no-translate]')) return;
		var store = ATTR_ORIG.get(el) || {};
		ATTRS.forEach(function (a) {
			if (!el.hasAttribute(a)) return;
			var val = el.getAttribute(a);
			if (!(a in store) || store['_set_' + a] !== val) store[a] = val;
			var v = translate(store[a], current);
			store['_set_' + a] = v;
			if (val !== v) el.setAttribute(a, v);
		});
		ATTR_ORIG.set(el, store);
	}
	function walk(root) {
		if (root.nodeType === 3) { doText(root); return; }
		if (root.nodeType !== 1) return;
		doAttrs(root);
		var w = document.createTreeWalker(root, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT);
		var n;
		while ((n = w.nextNode())) { if (n.nodeType === 3) doText(n); else doAttrs(n); }
	}
	var observer = null;
	function applyAll() {
		if (observer) observer.disconnect();
		document.documentElement.lang = current;
		if (titleOrig === null) titleOrig = document.title;
		document.title = translate(titleOrig, current);
		walk(document.body);
		updateSwitcher();
		if (observer) observer.observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATTRS });
	}

	// ---------- the switcher button ----------
	var wrap, btn, list;
	function buildSwitcher() {
		var css = document.createElement('style');
		css.textContent =
			'.hixz-lang{position:fixed;top:6px;right:180px;z-index:10000;font-family:Inter,sans-serif}' +
			'.hixz-lang-btn{display:inline-flex;align-items:center;gap:6px;height:40px;padding:0 12px;border-radius:10px;border:1px solid rgba(255,255,255,.18);' +
			'background:rgba(5,10,6,.78);color:#fff;font:700 12px/1 Inter,sans-serif;letter-spacing:.12em;cursor:pointer;box-shadow:none;text-transform:uppercase}' +
			'.hixz-lang-btn:hover,.hixz-lang.open .hixz-lang-btn{border-color:#5ea66e;color:#fff}' +
			'.hixz-lang-btn:focus-visible,.hixz-lang-list button:focus-visible{outline:2px solid #8dd49d;outline-offset:2px}' +
			'.hixz-lang-btn svg{width:16px;height:16px;fill:none;stroke:#5ea66e;stroke-width:2}' +
			'.hixz-lang-list{display:none;position:absolute;right:0;top:46px;min-width:170px;margin:0;padding:6px;list-style:none;background:#050a06;' +
			'border:1px solid rgba(255,255,255,.12);border-radius:12px;box-shadow:0 10px 30px rgba(0,0,0,.45)}' +
			'.hixz-lang.open .hixz-lang-list{display:block}' +
			'.hixz-lang-list li{margin:0;padding:0}' +
			'.hixz-lang-list button{display:flex;justify-content:space-between;align-items:center;width:100%;min-height:44px;padding:0 12px;border:0;border-radius:8px;' +
			'background:transparent;color:#fff;font:500 14px/1 Inter,sans-serif;letter-spacing:.02em;text-transform:none;cursor:pointer;box-shadow:none}' +
			'.hixz-lang-list button:hover{background:rgba(94,166,110,.15)}' +
			'.hixz-lang-list button[aria-current="true"]{color:#8dd49d;font-weight:700}' +
			'.hixz-lang-list button span{font-size:11px;letter-spacing:.12em;opacity:.6}' +
			'@media screen and (max-width:736px){.hixz-lang-btn{height:36px;padding:0 10px}}';
		document.head.appendChild(css);
		wrap = document.createElement('div');
		wrap.className = 'hixz-lang';
		wrap.setAttribute('data-no-translate', '');
		btn = document.createElement('button');
		btn.type = 'button';
		btn.className = 'hixz-lang-btn';
		btn.setAttribute('aria-haspopup', 'true');
		btn.setAttribute('aria-expanded', 'false');
		btn.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/></svg><span class="hixz-lang-cur"></span>';
		list = document.createElement('ul');
		list.className = 'hixz-lang-list';
		LANGS.forEach(function (l) {
			var li = document.createElement('li');
			var b = document.createElement('button');
			b.type = 'button';
			b.lang = l.code;
			b.setAttribute('data-lang', l.code);
			b.innerHTML = l.name + ' <span>' + l.short + '</span>';
			b.addEventListener('click', function () { setLang(l.code); close(); btn.focus(); });
			li.appendChild(b);
			list.appendChild(li);
		});
		wrap.appendChild(btn);
		wrap.appendChild(list);
		document.body.appendChild(wrap);
		place();
		window.addEventListener('resize', place);
		window.addEventListener('load', place);
		btn.addEventListener('click', function (e) { e.stopPropagation(); wrap.classList.contains('open') ? close() : open(); });
		document.addEventListener('click', function (e) { if (!wrap.contains(e.target)) close(); });
		document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && wrap.classList.contains('open')) { close(); btn.focus(); } });
	}
	// Sit just left of the menu button, centred in the header bar (works on every page and screen size)
	function place() {
		if (!wrap) return;
		var toggle = document.querySelector('.menuToggle');
		var header = document.getElementById('header');
		if (toggle) {
			var r = toggle.getBoundingClientRect();
			var label = toggle.querySelector('span');
			var left = r.left;
			if (label) { var lr = label.getBoundingClientRect(); if (lr.width > 0) left = Math.min(left, lr.left); }
			wrap.style.right = Math.max(8, document.documentElement.clientWidth - left + 8) + 'px';
		}
		if (header) {
			var hh = header.getBoundingClientRect().height;
			wrap.style.top = Math.max(4, Math.round((hh - btn.offsetHeight) / 2)) + 'px';
		}
	}
	function open() { wrap.classList.add('open'); btn.setAttribute('aria-expanded', 'true'); }
	function close() { wrap.classList.remove('open'); btn.setAttribute('aria-expanded', 'false'); }
	var LABEL = { en: 'Language', es: 'Idioma', pap: 'Idioma', nl: 'Taal' };
	function updateSwitcher() {
		if (!btn) return;
		var cur = LANGS.filter(function (l) { return l.code === current; })[0];
		btn.querySelector('.hixz-lang-cur').textContent = cur.short;
		btn.setAttribute('aria-label', LABEL[current] + ': ' + cur.name);
		list.querySelectorAll('button').forEach(function (b) { b.setAttribute('aria-current', b.getAttribute('data-lang') === current ? 'true' : 'false'); });
	}
	function setLang(code) {
		current = code;
		try { localStorage.setItem(KEY, code); } catch (e) {}
		applyAll();
	}

	function init() {
		buildSwitcher();
		observer = new MutationObserver(function (muts) {
			observer.disconnect();
			muts.forEach(function (m) {
				if (m.type === 'characterData') doText(m.target);
				else if (m.type === 'attributes') doAttrs(m.target);
				else m.addedNodes.forEach(walk);
			});
			observer.observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATTRS });
		});
		applyAll();
	}
	if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
	window.hixzSetLanguage = setLang;
})();
