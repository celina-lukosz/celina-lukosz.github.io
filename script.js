const slides = document.querySelectorAll('.slide');
const dotsContainer = document.getElementById('sliderDots');
const captionEl = document.getElementById('slideCaption');
const sliderEl = document.querySelector('.hero-slider');
let currentIndex = 0;
let currentLang = localStorage.getItem('siteLang') || 'de';
let slideInterval = null;
let isHovered = false;

function updateCaption() {
  if (!slides.length || !captionEl) return;
  const activeSlide = slides[currentIndex];
  captionEl.textContent = activeSlide.getAttribute('data-caption-' + currentLang) || '';
}

function stopSlider() {
  if (slideInterval) {
    clearInterval(slideInterval);
    slideInterval = null;
  }
}

function startSlider() {
  stopSlider();
  if (!isHovered && slides.length > 1) {
    slideInterval = setInterval(nextSlide, 7000);
  }
}

function goToSlide(index) {
  const dots = document.querySelectorAll('.dot');
  slides[currentIndex].classList.remove('active');
  if (dots[currentIndex]) dots[currentIndex].classList.remove('active');
  currentIndex = (index + slides.length) % slides.length;
  slides[currentIndex].classList.add('active');
  if (dots[currentIndex]) dots[currentIndex].classList.add('active');
  updateCaption();
}

function nextSlide() {
  goToSlide(currentIndex + 1);
}

function prevSlide() {
  goToSlide(currentIndex - 1);
}

if (slides.length > 0 && dotsContainer) {
  dotsContainer.innerHTML = '';
  slides.forEach((_, index) => {
    const dot = document.createElement('button');
    dot.type = 'button';
    dot.classList.add('dot');
    if (index === 0) dot.classList.add('active');
    dot.addEventListener('click', () => {
      goToSlide(index);
      startSlider();
    });
    dotsContainer.appendChild(dot);
  });

  const nextBtn = document.getElementById('nextSlide');
  const prevBtn = document.getElementById('prevSlide');
  if (nextBtn) nextBtn.addEventListener('click', () => { nextSlide(); startSlider(); });
  if (prevBtn) prevBtn.addEventListener('click', () => { prevSlide(); startSlider(); });

  if (sliderEl) {
    sliderEl.addEventListener('pointerenter', () => {
      isHovered = true;
      stopSlider();
    });
    sliderEl.addEventListener('pointerleave', () => {
      isHovered = false;
      startSlider();
    });
  }

  startSlider();
}

const translations = {
  de: {
    navStart: "Start",
    navProjects: "Projekte",
    navProfile: "Über mich",
    navContact: "Kontakt",
    heroTitle: "TV und Film Kamera <span>·</span> 1. AC",
    heroDesc: "Visuelle Bildgestaltung und präzise Kameraarbeit – vom szenischen Filmset über das TV-Studio bis hin zu flexiblen EB-Drehs im Außenbereich.",
    heroBtnWork: "Ausgewählte Arbeiten",
    skillsHeading1: "Einsatzbereiche",
    roleTag1: "1. AC",
    roleTag2: "Szenische Kamera",
    roleTag3: "TV Live & EB Kamera",
    skillsHeading2: "Erfahrungen mit Kamerasystemen & Technik",
    techPedestals: "Studio-Pumpen",
    aboutHeading: "Über mich",
    aboutP1: "Hi, ich bin Celina – eine 26-jährige Filmemacherin mit Sitz in Frankfurt am Main und einer großen Leidenschaft für alles, was hinter der Kamera passiert. Im August 2025 habe ich meinen Bachelor in Audiovisuellen Medien an der Hochschule der Medien in Stuttgart abgeschlossen. In dieser Zeit konnte ich in viele verschiedene Bereiche des Filmemachens eintauchen und herausfinden, was mich am meisten begeistert.",
    aboutP2: "Seitdem habe ich vielfältige Erfahrungen in der Kameraarbeit gesammelt – sowohl im TV-Bereich als auch bei Kurzfilmen und Kurzdokumentationen.",
    aboutP3: "Eine weitere Rolle, die ich besonders mag, ist die Arbeit als 1. AC. Ich liebe die Mischung aus praktischer, technischer Arbeit – Kameras zu riggen und Equipment zu entdecken – und der kreativen Herausforderung, die Schärfe zu ziehen und zu erleben, wie unterschiedliche Objektive den Look und die Stimmung einer Szene prägen.",
    aboutP4: "Kameras haben mich schon immer sowohl aus technischer als auch aus kreativer Perspektive fasziniert. Gleichzeitig bin ich neugierig auf Schnitt und all die anderen Prozesse, die eine Film- oder TV-Produktion zum Leben erwecken. Ich bin immer offen dafür, Neues zu lernen, zu experimentieren und mit jedem Projekt weiter zu wachsen.",
    projectsLabel: "Filmografie & Broadcast",
    projectsHeading: "Ausgewählte Projekte",
    card1Title: "Szenischer Kurzfilm / Commercial",
    card1Desc: "Bildgestaltung, Lichtkonzept und Kameraarbeit für eine atmosphärische Produktion mit anamorphotischen Optiken.",
    card1Meta: "Spielfilm · 2026 · ARRI Alexa / Amira",
    card2Role: "TV Live & EB Kamera",
    card2Title: "TV-Magazin, Live-Studio & Außenreportage",
    card2Desc: "Mehrkamera-Betrieb im Sendestudio sowie mobile EB-Einsätze, Interviews und Live-Schalten vor Ort.",
    card2Meta: "TV / Broadcast · 2025/2026 · Sony FX9 / Studio",
    card3Role: "1. Assistant Camera (A-Cam)",
    card3Title: "Serie & Musikvideo-Produktion",
    card3Desc: "Präzises Focus Pulling bei Steadicam-, Dolly- und Handheld-Passagen unter anspruchsvollen Lichtbedingungen.",
    card3Meta: "Serie / Musikvideo · 2025 · Sony Venice",
    contactHeading: "Kontakt",
    contactDesc: "Für Dreh-Anfragen als Kamerafrau (Film / TV) oder 1. AC freue ich mich über eine Nachricht.",
    contactBtn: "E-Mail schreiben",
    footerText: "© 2026 Celina Lukosz · TV und Film Kamera · 1. AC"
  },
  en: {
    navStart: "Home",
    navProjects: "Projects",
    navProfile: "About Me",
    navContact: "Contact",
    heroTitle: "TV and Film Camera <span>·</span> 1st AC",
    heroDesc: "Visual storytelling and precise camera operation – from narrative film sets and live TV studios to agile ENG location shoots.",
    heroBtnWork: "Selected Works",
    skillsHeading1: "Areas of Expertise",
    roleTag1: "1st AC",
    roleTag2: "Cinema Camera",
    roleTag3: "TV Live & ENG Camera",
    skillsHeading2: "Camera Systems & Gear Experience",
    techPedestals: "Studio Camera",
    aboutHeading: "About Me",
    aboutP1: "Hi, I’m Celina – a 26-year-old filmmaker, currently based in Frankfurt am Main, with a huge interest for everything that happens behind the camera. In August 2025, I graduated with a Bachelor’s degree in Audiovisual Media from the Hochschule der Medien in Stuttgart. During that time, I had the chance to dive into many different aspects of filmmaking and discover what excites me most.",
    aboutP2: "Since then, I’ve gained hands-on camera experience across TV productions as well as short films and short documentaries.",
    aboutP3: "Another role I really love is working as a 1st AC. I love the mix of hands-on technical work: rigging cameras, exploring gear and the creative challenge of pulling focus and learning how different lenses shape the look and feel of a scene.",
    aboutP4: "Cameras have always fascinated me, both from a technical and a creative perspective. At the same time, I’m curious about editing and all the other processes that bring a film or TV production to life. I’m always eager to learn, experiment, and grow with every project I take on.",
    projectsLabel: "Filmography & Broadcast",
    projectsHeading: "Selected Projects",
    card1Title: "Narrative Short / Commercial",
    card1Desc: "Cinematography, lighting design, and camera operation for an atmospheric production shot on anamorphic lenses.",
    card1Meta: "Narrative · 2026 · ARRI Alexa / Amira",
    card2Role: "TV Live & ENG Camera",
    card2Title: "TV Magazine, Live Studio & Location Reporting",
    card2Desc: "Multi-camera operation in live broadcast studios as well as mobile ENG shoots, interviews, and live feeds on location.",
    card2Meta: "TV / Broadcast · 2025/2026 · Sony FX9 / Studio",
    card3Role: "1st Assistant Camera (A-Cam)",
    card3Title: "Series & Music Video Production",
    card3Desc: "Precision focus pulling for Steadicam, dolly, and handheld sequences under challenging lighting conditions.",
    card3Meta: "Series / Music Video · 2025 · Sony Venice",
    contactHeading: "Contact",
    contactDesc: "For bookings as Camera Operator (Film / TV) or 1st AC, feel free to get in touch.",
    contactBtn: "Send Email",
    footerText: "© 2026 Celina Lukosz · TV and Film Camera · 1st AC"
  }
};

const langBtns = document.querySelectorAll('.lang-btn');
function setLanguage(lang) {
  currentLang = lang;
  localStorage.setItem('siteLang', lang);
  document.documentElement.lang = lang;
  langBtns.forEach(btn => btn.classList.toggle('active', btn.dataset.lang === lang));
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (translations[lang][key]) el.innerHTML = translations[lang][key];
  });
  updateCaption();
}

langBtns.forEach(btn => btn.addEventListener('click', () => setLanguage(btn.dataset.lang)));
setLanguage(currentLang);

document.addEventListener('contextmenu', function (e) {
  if (e.target.tagName === 'IMG' || e.target.classList.contains('slide')) {
    e.preventDefault();
  }
});

document.addEventListener('dragstart', function (e) {
  if (e.target.tagName === 'IMG') {
    e.preventDefault();
  }
});
