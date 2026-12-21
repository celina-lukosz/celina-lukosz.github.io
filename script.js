const slides = document.querySelectorAll('.slide');
const dotsContainer = document.getElementById('sliderDots');
const captionEl = document.getElementById('slideCaption');
let currentIndex = 0;
let currentLang = 'de';
let slideInterval;

slides.forEach((_, index) => {
  const dot = document.createElement('button');
  dot.type = 'button';
  dot.classList.add('dot');
  if (index === 0) dot.classList.add('active');
  dot.addEventListener('click', () => {
    goToSlide(index);
    resetInterval();
  });
  dotsContainer.appendChild(dot);
});

const dots = document.querySelectorAll('.dot');

function updateCaption() {
  const activeSlide = slides[currentIndex];
  captionEl.textContent = activeSlide.getAttribute('data-caption-' + currentLang) || '';
}

function goToSlide(index) {
  slides[currentIndex].classList.remove('active');
  dots[currentIndex].classList.remove('active');
  currentIndex = (index + slides.length) % slides.length;
  slides[currentIndex].classList.add('active');
  dots[currentIndex].classList.add('active');
  updateCaption();
}

function nextSlide() { goToSlide(currentIndex + 1); }
function prevSlide() { goToSlide(currentIndex - 1); }

function resetInterval() {
  clearInterval(slideInterval);
  slideInterval = setInterval(nextSlide, 5000);
}

document.getElementById('nextSlide').addEventListener('click', () => { nextSlide(); resetInterval(); });
document.getElementById('prevSlide').addEventListener('click', () => { prevSlide(); resetInterval(); });
slideInterval = setInterval(nextSlide, 5000);

const translations = {
  de: {
    logoSub: "1. AC · DoP · TV-Kamera",
    navProfile: "Profil",
    navProjects: "Projekte",
    navContact: "Kontakt",
    heroTag: "1. AC · Director of Photography · TV-Kamerafrau",
    heroDesc: "Visuelle Bildgestaltung und präzise Kameraarbeit – vom szenischen Filmset über das TV-Studio bis hin zu flexiblen EB-Drehs im Außenbereich.",
    heroBtnWork: "Ausgewählte Arbeiten",
    heroBtnBook: "Verfügbarkeit anfragen",
    aboutLabel: "Über mich",
    aboutHeading: "Kameraabteilung, Bildgestaltung & Broadcast",
    aboutP1: "Als <strong>1. Assistant Camera (1. AC)</strong> sorge ich am Set für verlässliche Schärfe, strukturierte Kamera-Workflows und einen reibungslosen Ablauf zwischen Regie, DoP und Kamera-Team – auch unter hohem Zeitdruck und bei komplexen Kamerabewegungen.",
    aboutP2: "Als <strong>Director of Photography (DoP)</strong> entwickle ich visuelle Konzepte, Lichtstimmungen und Bildsprachen für Spielfilm, Werbung und Musikvideos.",
    aboutP3: "Darüber hinaus arbeite ich als <strong>TV-Kamerafrau im Studio sowie im Außenbereich (EB)</strong> – routiniert in Live-Sendungen, Mehrkamera-Produktionen, Reportagen und aktuellen Außen-Einsätzen.",
    skillsHeading1: "Einsatzbereiche",
    tag1: "1. AC / Focus Puller",
    tag3: "TV-Kamera Studio",
    tag4: "EB-Kamera / Außenbereich",
    tag5: "Szenischer Film & Werbung",
    tag6: "Live & Reportage",
    skillsHeading2: "Kamerasysteme & Technik",
    techBroadcast: "Studio-Kamerazüge & Teleprompter",
    projectsLabel: "Filmografie & Broadcast",
    projectsHeading: "Ausgewählte Projekte",
    card1Title: "Szenischer Kurzfilm / Commercial",
    card1Desc: "Bildgestaltung, Lichtkonzept und Kameraarbeit für eine atmosphärische Produktion mit anamorphotischen Optiken.",
    card1Meta: "Spielfilm · 2026 · ARRI Alexa Mini LF",
    card2Role: "TV-Kamerafrau (Studio & EB)",
    card2Title: "TV-Magazin, Live-Studio & Außenreportage",
    card2Desc: "Mehrkamera-Betrieb im Sendestudio sowie mobile EB-Einsätze, Interviews und Live-Schalten vor Ort.",
    card2Meta: "TV / Broadcast · 2025/2026 · Sony Broadcast / FX9",
    card3Title: "Serie & Musikvideo-Produktion",
    card3Desc: "Präzises Focus Pulling bei Steadicam-, Dolly- und Handheld-Passagen unter anspruchsvollen Lichtbedingungen.",
    card3Meta: "Serie / Musikvideo · 2025 · Sony Venice",
    contactLabel: "Booking & Kontakt",
    contactHeading: "Verfügbarkeit & Anfragen",
    contactDesc: "Für Dreh-Anfragen als 1. AC, DoP oder TV-Kamerafrau (Studio / EB), Showreel-Links oder Crew-Listen freue ich mich über eine Nachricht.",
    contactBtn: "E-Mail schreiben",
    footerText: "© 2026 Celina Lukosz · 1. AC, Director of Photography & TV-Kamerafrau"
  },
  en: {
    logoSub: "1st AC · DoP · TV Camera",
    navProfile: "Profile",
    navProjects: "Projects",
    navContact: "Contact",
    heroTag: "1st AC · Director of Photography · TV Camera Operator",
    heroDesc: "Visual storytelling and precise camera operation – from narrative film sets and live TV studios to agile ENG location shoots.",
    heroBtnWork: "Selected Works",
    heroBtnBook: "Check Availability",
    aboutLabel: "About Me",
    aboutHeading: "Camera Department, Cinematography & Broadcast",
    aboutP1: "As a <strong>1st Assistant Camera (1st AC)</strong>, I ensure tack-sharp focus, structured camera workflows, and seamless coordination between Director, DoP, and camera crew – even under tight schedules and complex camera movements.",
    aboutP2: "As a <strong>Director of Photography (DoP)</strong>, I craft visual concepts, lighting setups, and cinematic imagery for narrative films, commercials, and music videos.",
    aboutP3: "In addition, I work as a <strong>TV Camera Operator in both studio and location (ENG) environments</strong> – experienced in live broadcasts, multi-camera productions, documentaries, and on-location news/feature reporting.",
    skillsHeading1: "Areas of Expertise",
    tag1: "1st AC / Focus Puller",
    tag3: "TV Studio Camera",
    tag4: "ENG / Location Camera",
    tag5: "Narrative & Commercial",
    tag6: "Live Broadcast & Documentary",
    skillsHeading2: "Camera Systems & Gear",
    techBroadcast: "Studio Camera Chains & Teleprompter",
    projectsLabel: "Filmography & Broadcast",
    projectsHeading: "Selected Projects",
    card1Title: "Narrative Short / Commercial",
    card1Desc: "Cinematography, lighting design, and camera operation for an atmospheric production shot on anamorphic lenses.",
    card1Meta: "Narrative · 2026 · ARRI Alexa Mini LF",
    card2Role: "TV Camera Operator (Studio & ENG)",
    card2Title: "TV Magazine, Live Studio & Location Reporting",
    card2Desc: "Multi-camera operation in live broadcast studios as well as mobile ENG shoots, interviews, and live feeds on location.",
    card2Meta: "TV / Broadcast · 2025/2026 · Sony Broadcast / FX9",
    card3Title: "Series & Music Video Production",
    card3Desc: "Precision focus pulling for Steadicam, dolly, and handheld sequences under challenging lighting conditions.",
    card3Meta: "Series / Music Video · 2025 · Sony Venice",
    contactLabel: "Booking & Contact",
    contactHeading: "Availability & Inquiries",
    contactDesc: "For bookings as 1st AC, DoP, or TV Camera Operator (Studio / ENG), showreel links, or crew lists, feel free to get in touch.",
    contactBtn: "Send Email",
    footerText: "© 2026 Celina Lukosz · 1st AC, Director of Photography & TV Camera Operator"
  }
};

const langBtns = document.querySelectorAll('.lang-btn');
function setLanguage(lang) {
  currentLang = lang;
  document.documentElement.lang = lang;
  langBtns.forEach(btn => btn.classList.toggle('active', btn.dataset.lang === lang));
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (translations[lang][key]) el.innerHTML = translations[lang][key];
  });
  updateCaption();
}

langBtns.forEach(btn => btn.addEventListener('click', () => setLanguage(btn.dataset.lang)));
