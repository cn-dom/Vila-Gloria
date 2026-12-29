const CONTACT = {
  email: "REPLACE_WITH_OWNER_EMAIL",
  whatsapp: "REPLACE_WITH_WHATSAPP_NUMBER"
};

const translations = {
  hr: {
    announcement:"NOVA SELA · DALMACIJA · HRVATSKA",navAbout:"O vili",navGallery:"Galerija",navExplore:"Okolica",navFaq:"Pitanja",navContact:"Kontakt",book:"Pošalji upit",
    heroEyebrow:"VAŠ KUTAK DALMACIJE",heroTitle:"Odmor koji<br><em>ostaje u sjećanju.</em>",heroText:"Pronađite svoj mir u Novim Selima i otkrijte ljepotu dalmatinskog zaleđa.",checkDates:"Provjerite termine",discover:"Upoznajte vilu",
    aboutEyebrow:"DOBRO DOŠLI U VILU GLORIA",aboutTitle:"Mjesto za usporiti,<br><em>udah­nuti i uživati.</em>",aboutText:"Smještena u mirnom okruženju Novih Sela, Vila Gloria zamišljena je kao polazište za opušten odmor, druženje i istraživanje Dalmacije. Ovdje se susreću tišina dalmatinskog zaleđa, priroda i blizina uzbudljivih izleta.",askStay:"Raspitajte se o boravku",photoNote:"VAŠ ODMOR POČINJE OVDJE",
    feature1Title:"Privatnost i mir",feature1Text:"Uživajte u opuštenom ritmu dalmatinskog zaleđa.",feature2Title:"Priroda nadohvat ruke",feature2Text:"Otkrijte rijeku Cetinu, planinske krajolike i more.",feature3Title:"Doživljaji za pamćenje",feature3Text:"Izleti, aktivni odmor i posebni trenuci s obitelji.",
    galleryEyebrow:"POGLEDAJTE OKO SEBE",galleryTitle:"Mali pregled<br><em>vašeg budućeg odmora.</em>",galleryText:"Ovdje će vas dočekati fotografije stvarne Vile Gloria. Za sada su prikazane ogledne fotografije koje možete jednostavno zamijeniti.",galleryLabel1:"PROSTOR ZA ODMOR",galleryLabel2:"TRENuci ZA PAMĆENJE",imageDisclaimer:"Napomena: fotografije su privremene ilustracije, nisu fotografije stvarnog objekta.",
    nearEyebrow:"DOŽIVITE VIŠE OD ODMORA",nearTitle:"Dalmacija vas<br><em>zove na istraživanje.</em>",nearText:"Iz Vile Gloria možete krenuti u otkrivanje obale, rijeke i posebnih lokalnih atrakcija.",omisText:"Šarmantni dalmatinski grad na ušću Cetine, poznat po staroj jezgri, plažama i impresivnom kanjonu.",visitOmis:"Otkrijte Omiš",raftingText:"Doživite smaragdnu rijeku, kanjon i uzbudljivu avanturu uz iskusne lokalne vodiče.",raftingLink:"Istražite rafting",christmasText:"Posebna blagdanska atrakcija u Gornjem Docu. Provjerite datume i radno vrijeme prije posjeta.",christmasLink:"Pogledajte detalje",seasonNote:"Božićno selo je sezonska atrakcija i nije otvoreno tijekom cijele godine.",
    locationEyebrow:"LOKACIJA",locationTitle:"Između mira<br><em>i dalmatinskih doživljaja.</em>",locationText:"Vila Gloria nalazi se u Novim Selima, u dalmatinskom zaleđu. Točna lokacija i karta bit će dodane nakon potvrde adrese objekta.",openMap:"Pronađite Nova Sela na karti",
    bookingEyebrow:"ISPLANIRAJTE SVOJ DOLAZAK",bookingTitle:"Vaš odmor<br><em>počinje jednim upitom.</em>",bookingText:"Pošaljite nam željene datume i broj gostiju. Rado ćemo vam odgovoriti s informacijama o dostupnosti.",nameLabel:"Ime i prezime",arrivalLabel:"Dolazak",departureLabel:"Odlazak",guestsLabel:"Broj gostiju",messageLabel:"Poruka (opcionalno)",sendRequest:"Pripremi upit",formNote:"Upit se priprema za slanje e-mailom. Rezervacija nije potvrđena dok vlasnik ne odgovori.",
    faqEyebrow:"DOBRO JE ZNATI",faqTitle:"Česta pitanja.",q1:"Kako mogu provjeriti dostupnost?",a1:"Ispunite obrazac za upit i vlasnik će vam odgovoriti s informacijama o željenom terminu.",q2:"Je li rezervacija odmah potvrđena?",a2:"Ne. Slanje obrasca predstavlja upit. Termin je potvrđen tek nakon izravne potvrde vlasnika.",q3:"Jesu li fotografije na stranici stvarne?",a3:"Trenutačne fotografije su ogledne i bit će zamijenjene stvarnim fotografijama Vile Gloria.",q4:"Je li Božićno selo otvoreno cijele godine?",a4:"Ne, riječ je o sezonskoj atrakciji. Prije posjeta provjerite aktualne datume rada na službenoj stranici.",
    footerText:"Vaš miran kutak u srcu Dalmacije. Radujemo se vašem dolasku.",footerExplore:"ISTRAŽITE",footerContact:"KONTAKT",footerRights:"S ljubavlju iz Dalmacije.",backTop:"Povratak na vrh ↑"
  },
  en: {
    announcement:"NOVA SELA · DALMATIA · CROATIA",navAbout:"The villa",navGallery:"Gallery",navExplore:"Explore",navFaq:"FAQ",navContact:"Contact",book:"Send enquiry",
    heroEyebrow:"YOUR LITTLE CORNER OF DALMATIA",heroTitle:"A getaway<br><em>to remember.</em>",heroText:"Find your peace in Nova Sela and discover the beauty of Dalmatian hinterland.",checkDates:"Check your dates",discover:"Discover the villa",
    aboutEyebrow:"WELCOME TO VILLA GLORIA",aboutTitle:"A place to slow down,<br><em>breathe and enjoy.</em>",aboutText:"Set in the peaceful surroundings of Nova Sela, Villa Gloria is a starting point for a relaxing stay, time together and discovering Dalmatia. Enjoy the quiet of the hinterland, nature and memorable day trips.",askStay:"Ask about your stay",photoNote:"YOUR HOLIDAY STARTS HERE",
    feature1Title:"Privacy and peace",feature1Text:"Enjoy the relaxed rhythm of the Dalmatian hinterland.",feature2Title:"Nature close by",feature2Text:"Discover the Cetina River, mountain scenery and the sea.",feature3Title:"Memories to make",feature3Text:"Day trips, outdoor adventures and time with family.",
    galleryEyebrow:"TAKE A LOOK AROUND",galleryTitle:"A glimpse of<br><em>your next getaway.</em>",galleryText:"Real photos of Villa Gloria will be shown here. Temporary sample images are displayed for now and can be easily replaced.",galleryLabel1:"A PLACE TO UNWIND",galleryLabel2:"MOMENTS TO REMEMBER",imageDisclaimer:"Please note: these are temporary illustrative images, not photos of the actual property.",
    nearEyebrow:"MORE THAN JUST A STAY",nearTitle:"Dalmatia is calling<br><em>you to explore.</em>",nearText:"From Villa Gloria, set out to discover the coast, the river and special local attractions.",omisText:"A charming Dalmatian town at the mouth of the Cetina, known for its old town, beaches and impressive canyon.",visitOmis:"Discover Omiš",raftingText:"Experience the emerald river, its canyon and an exciting adventure with experienced local guides.",raftingLink:"Explore rafting",christmasText:"A special festive attraction in Gornji Dolac. Check opening dates and hours before visiting.",christmasLink:"See details",seasonNote:"Božićno Selo is a seasonal attraction and is not open all year round.",
    locationEyebrow:"LOCATION",locationTitle:"Between peaceful days<br><em>and Dalmatian adventures.</em>",locationText:"Villa Gloria is located in Nova Sela in the Dalmatian hinterland. The exact location and map pin will be added once the property address is confirmed.",openMap:"Find Nova Sela on the map",
    bookingEyebrow:"PLAN YOUR ARRIVAL",bookingTitle:"Your holiday<br><em>starts with an enquiry.</em>",bookingText:"Send us your preferred dates and number of guests. We will be happy to reply with availability information.",nameLabel:"Full name",arrivalLabel:"Arrival",departureLabel:"Departure",guestsLabel:"Number of guests",messageLabel:"Message (optional)",sendRequest:"Prepare enquiry",formNote:"Your enquiry will be prepared as an email. No booking is confirmed until the owner replies.",
    faqEyebrow:"GOOD TO KNOW",faqTitle:"Frequently asked questions.",q1:"How can I check availability?",a1:"Submit the enquiry form and the owner will reply with information about your preferred dates.",q2:"Is my booking confirmed immediately?",a2:"No. Submitting the form is an enquiry. Your stay is confirmed only after direct confirmation from the owner.",q3:"Are the photos on this website real?",a3:"The current photos are samples and will be replaced with actual Villa Gloria photos.",q4:"Is Božićno Selo open all year?",a4:"No, it is a seasonal attraction. Please check current opening dates on its official website before visiting.",
    footerText:"Your peaceful corner in the heart of Dalmatia. We look forward to welcoming you.",footerExplore:"EXPLORE",footerContact:"CONTACT",footerRights:"Made with love in Dalmatia.",backTop:"Back to top ↑"
  },
  de: {
    announcement:"NOVA SELA · DALMATIEN · KROATIEN",navAbout:"Die Villa",navGallery:"Galerie",navExplore:"Umgebung",navFaq:"Fragen",navContact:"Kontakt",book:"Anfrage senden",
    heroEyebrow:"IHR KLEINER ORT IN DALMATIEN",heroTitle:"Ein Urlaub,<br><em>der in Erinnerung bleibt.</em>",heroText:"Finden Sie Ruhe in Nova Sela und entdecken Sie die Schönheit des dalmatinischen Hinterlands.",checkDates:"Termine anfragen",discover:"Villa entdecken",
    aboutEyebrow:"WILLKOMMEN IN DER VILLA GLORIA",aboutTitle:"Ein Ort zum Entspannen,<br><em>Durchatmen und Genießen.</em>",aboutText:"In der ruhigen Umgebung von Nova Sela ist die Villa Gloria ein Ausgangspunkt für Erholung, gemeinsame Zeit und Entdeckungen in Dalmatien. Genießen Sie die Stille des Hinterlands, die Natur und schöne Ausflüge.",askStay:"Aufenthalt anfragen",photoNote:"IHR URLAUB BEGINNT HIER",
    feature1Title:"Privatsphäre und Ruhe",feature1Text:"Genießen Sie den entspannten Rhythmus des dalmatinischen Hinterlands.",feature2Title:"Natur ganz in der Nähe",feature2Text:"Entdecken Sie den Fluss Cetina, Berglandschaften und das Meer.",feature3Title:"Erlebnisse für schöne Erinnerungen",feature3Text:"Ausflüge, Aktivurlaub und besondere Momente mit der Familie.",
    galleryEyebrow:"SEHEN SIE SICH UM",galleryTitle:"Ein kleiner Vorgeschmack<br><em>auf Ihren nächsten Urlaub.</em>",galleryText:"Hier werden später echte Fotos der Villa Gloria gezeigt. Bis dahin sehen Sie beispielhafte Bilder, die leicht ersetzt werden können.",galleryLabel1:"RAUM ZUM ENTSPANNEN",galleryLabel2:"MOMENTE FÜR IMMER",imageDisclaimer:"Hinweis: Dies sind vorläufige Beispielbilder, keine Fotos des tatsächlichen Hauses.",
    nearEyebrow:"MEHR ALS NUR URLAUB",nearTitle:"Dalmatien lädt Sie<br><em>zum Entdecken ein.</em>",nearText:"Von der Villa Gloria aus können Sie die Küste, den Fluss und besondere Ausflugsziele entdecken.",omisText:"Eine charmante dalmatinische Stadt an der Cetina-Mündung, bekannt für die Altstadt, Strände und die beeindruckende Schlucht.",visitOmis:"Omiš entdecken",raftingText:"Erleben Sie den smaragdgrünen Fluss, die Schlucht und ein Abenteuer mit erfahrenen lokalen Guides.",raftingLink:"Rafting entdecken",christmasText:"Eine besondere Weihnachtsattraktion in Gornji Dolac. Bitte Öffnungstermine und Zeiten vor dem Besuch prüfen.",christmasLink:"Weitere Informationen",seasonNote:"Das Weihnachtsdorf ist eine saisonale Attraktion und nicht ganzjährig geöffnet.",
    locationEyebrow:"LAGE",locationTitle:"Zwischen Ruhe<br><em>und dalmatinischen Erlebnissen.</em>",locationText:"Die Villa Gloria befindet sich in Nova Sela im dalmatinischen Hinterland. Der genaue Standort und die Kartenmarkierung werden nach Bestätigung der Objektadresse ergänzt.",openMap:"Nova Sela auf der Karte finden",
    bookingEyebrow:"PLANEN SIE IHRE ANREISE",bookingTitle:"Ihr Urlaub<br><em>beginnt mit einer Anfrage.</em>",bookingText:"Senden Sie uns Ihre gewünschten Reisedaten und die Gästezahl. Wir informieren Sie gerne über die Verfügbarkeit.",nameLabel:"Vor- und Nachname",arrivalLabel:"Anreise",departureLabel:"Abreise",guestsLabel:"Anzahl der Gäste",messageLabel:"Nachricht (optional)",sendRequest:"Anfrage vorbereiten",formNote:"Ihre Anfrage wird als E-Mail vorbereitet. Eine Buchung ist erst nach Bestätigung durch den Eigentümer verbindlich.",
    faqEyebrow:"GUT ZU WISSEN",faqTitle:"Häufige Fragen.",q1:"Wie kann ich die Verfügbarkeit prüfen?",a1:"Füllen Sie das Anfrageformular aus. Der Eigentümer informiert Sie über den gewünschten Zeitraum.",q2:"Ist die Buchung sofort bestätigt?",a2:"Nein. Das Absenden des Formulars ist eine Anfrage. Der Aufenthalt ist erst nach direkter Bestätigung durch den Eigentümer gebucht.",q3:"Sind die Fotos auf dieser Website echt?",a3:"Die aktuellen Fotos sind Beispielbilder und werden durch echte Fotos der Villa Gloria ersetzt.",q4:"Ist das Weihnachtsdorf das ganze Jahr geöffnet?",a4:"Nein, es ist eine saisonale Attraktion. Bitte prüfen Sie vor dem Besuch die aktuellen Öffnungszeiten auf der offiziellen Website.",
    footerText:"Ihr ruhiger Ort im Herzen Dalmatiens. Wir freuen uns auf Ihren Besuch.",footerExplore:"ENTDECKEN",footerContact:"KONTAKT",footerRights:"Mit Liebe aus Dalmatien.",backTop:"Zurück nach oben ↑"
  }
};

let currentLang = "hr";
function setLanguage(lang) {
  currentLang = translations[lang] ? lang : "hr";
  document.documentElement.lang = currentLang;
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const value = translations[currentLang][element.dataset.i18n];
    if (value) element.innerHTML = value;
  });
  document.querySelectorAll(".lang").forEach((button) => {
    const active = button.dataset.lang === currentLang;
    button.classList.toggle("active", active);
    button.setAttribute("aria-pressed", String(active));
  });
}
document.querySelectorAll(".lang").forEach((button) => button.addEventListener("click", () => setLanguage(button.dataset.lang)));

const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector(".main-nav");
menuToggle.addEventListener("click", () => {
  const open = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.textContent = open ? "×" : "☰";
});
mainNav.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => {
  mainNav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.textContent = "☰";
}));

const arrival = document.querySelector('input[name="arrival"]');
const departure = document.querySelector('input[name="departure"]');
const today = new Date();
const localToday = new Date(today.getTime() - today.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
arrival.min = localToday;
departure.min = localToday;
arrival.addEventListener("change", () => { departure.min = arrival.value || localToday; if (departure.value && departure.value <= arrival.value) departure.value = ""; });

document.querySelector("#booking-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const form = new FormData(event.currentTarget);
  if (form.get("departure") <= form.get("arrival")) {
    document.querySelector("#form-status").textContent = currentLang === "en" ? "Departure must be after arrival." : currentLang === "de" ? "Die Abreise muss nach der Anreise liegen." : "Datum odlaska mora biti nakon datuma dolaska.";
    return;
  }
  const subject = encodeURIComponent("Upit za boravak – Vila Gloria");
  const body = encodeURIComponent(
    "Ime: " + form.get("name") + "\nE-mail: " + form.get("email") +
    "\nDolazak: " + form.get("arrival") + "\nOdlazak: " + form.get("departure") +
    "\nBroj gostiju: " + form.get("guests") + "\nPoruka: " + form.get("message")
  );
  if (CONTACT.email === "REPLACE_WITH_OWNER_EMAIL") {
    document.querySelector("#form-status").textContent = currentLang === "en" ? "Demo form: add the owner's email in assets/js/site.js to enable sending." : currentLang === "de" ? "Demoformular: Bitte die E-Mail-Adresse des Eigentümers in assets/js/site.js eintragen." : "Demo obrazac: dodajte e-mail vlasnika u assets/js/site.js kako biste omogućili slanje.";
    return;
  }
  window.location.href = "mailto:" + CONTACT.email + "?subject=" + subject + "&body=" + body;
});
document.querySelector("#year").textContent = new Date().getFullYear();
setLanguage("hr");