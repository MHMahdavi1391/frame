(function () {
  'use strict';
  const dictionaries = {
    fa: {nav:'ناوبری صفحه',home:'خانه',links:'سایت‌ها و لینک‌ها',telegram:'تلگرام',instagram:'اینستاگرام',phone:'تلفن:',yelodesc:'لیبل موسیقی برای حمایت از هنرمندان مستقل.',tagline:'Beyond the Frame. فراتر از چارچوب — نوآوری، دقت و استقلال در فناوری دیجیتال.',company:'شرکت',about:'درباره ما',about1:'یک شرکت فناوری دیجیتال مدرن هستیم که در حوزه‌های نرم‌افزار، محصولات فناوری، الکترونیک، تجربیات دیجیتال و پروژه‌های خلاقانه فعالیت می‌کند.',about2:'هویت ما بر نوآوری، دقت و فراتر رفتن از چارچوب‌های متعارف استوار است. این هاب، پورتال رسمی مجموعه است.',ventures:'پروژه‌ها و شاخه‌ها',build:'آنچه می‌سازیم',vr:'کتابخانه VR',vrdesc:'ابزارها و کتابخانه واقعیت مجازی برای Quest و اندروید.',print:'پرینت سه‌بعدی',printdesc:'محصولات و سفارش از کانال تلگرام.',core:'هسته فناوری دیجیتال، نرم‌افزار و تجربیات.',founder:'بنیان‌گذار',founderdesc:'بنیان‌گذار شرکت. از نوجوانی با برنامه‌نویسی، امنیت و مدیریت پروژه‌های دیجیتال کار کرده و امروز چند حوزه را زیر یک سقف جمع کرده است.',contact:'ارتباط'},
    en: {nav:'Page navigation',home:'Home',links:'Sites & links',telegram:'Telegram',instagram:'Instagram',phone:'Phone:',yelodesc:'A music label supporting independent artists.',tagline:'Beyond the Frame — innovation, precision and independence in digital technology.',company:'Company',about:'About us',about1:'We are an independent digital technology company working across software, technology products, electronics, digital experiences and creative projects.',about2:'Our identity is built on innovation, precision and going beyond conventional boundaries. This hub is our official portal.',ventures:'Projects & ventures',build:'What we build',vr:'VR Library',vrdesc:'Virtual reality tools and resources for Quest and Android.',print:'3D Printing',printdesc:'Browse products and place orders through our Telegram channel.',core:'Digital technology, software and experiences.',founder:'Founder',founderdesc:'Founder of the company, working across programming, security and digital project management.',contact:'Contact'},
    fr: {nav:'Navigation',home:'Accueil',links:'Sites et liens',telegram:'Telegram',instagram:'Instagram',phone:'Téléphone :',yelodesc:'Un label musical qui soutient les artistes indépendants.',tagline:'Beyond the Frame — innovation, précision et indépendance dans les technologies numériques.',company:'Entreprise',about:'À propos',about1:'Nous sommes une entreprise indépendante de technologies numériques active dans les logiciels, les produits technologiques, l’électronique, les expériences numériques et les projets créatifs.',about2:'Notre identité repose sur l’innovation, la précision et le dépassement des limites conventionnelles. Ce portail est le site officiel du groupe.',ventures:'Projets et activités',build:'Nos réalisations',vr:'Bibliothèque VR',vrdesc:'Outils et ressources de réalité virtuelle pour Quest et Android.',print:'Impression 3D',printdesc:'Découvrez les produits et passez commande via notre chaîne Telegram.',core:'Technologies numériques, logiciels et expériences.',founder:'Fondateur',founderdesc:'Fondateur de l’entreprise, actif dans la programmation, la sécurité et la gestion de projets numériques.',contact:'Contact'},
    ru: {nav:'Навигация по странице',home:'Главная',links:'Сайты и ссылки',telegram:'Telegram',instagram:'Instagram',phone:'Телефон:',yelodesc:'Музыкальный лейбл для поддержки независимых артистов.',tagline:'Beyond the Frame — инновации, точность и независимость в цифровых технологиях.',company:'Компания',about:'О компании',about1:'Мы — независимая технологическая компания, работающая в сферах программного обеспечения, технологических продуктов, электроники, цифровых решений и творческих проектов.',about2:'Наша основа — инновации, точность и выход за привычные рамки. Этот сайт является официальным порталом компании.',ventures:'Проекты и направления',build:'Что мы создаём',vr:'Библиотека VR',vrdesc:'Инструменты и материалы виртуальной реальности для Quest и Android.',print:'3D-печать',printdesc:'Каталог продукции и заказы через наш канал в Telegram.',core:'Цифровые технологии, программное обеспечение и решения.',founder:'Основатель',founderdesc:'Основатель компании, работающий в области программирования, безопасности и управления цифровыми проектами.',contact:'Контакты'}
  };
  const supported = Object.keys(dictionaries);
  const browser = (navigator.languages || [navigator.language || 'en']).map(x => String(x).toLowerCase());
  const detected = browser.map(x => x.split('-')[0]).find(x => supported.includes(x)) || 'en';
  const select = document.getElementById('languageSelect');
  let manual = localStorage.getItem('frame-language');
  function apply(lang) {
    const d = dictionaries[lang] || dictionaries.en;
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'fa' ? 'rtl' : 'ltr';
    document.querySelectorAll('[data-i18n]').forEach(el => { const key = el.dataset.i18n; if (d[key]) el.textContent = d[key]; });
    document.title = lang === 'fa' ? 'Frame Industries | فناوری دیجیتال' : 'Frame Industries | Beyond the Frame';
    const description = document.querySelector('meta[name="description"]');
    if (description) description.content = lang === 'fa' ? 'پورتال رسمی Frame Industries؛ فناوری دیجیتال، نرم‌افزار و پروژه‌های خلاقانه.' : lang === 'fr' ? 'Portail officiel de Frame Industries : technologies numériques, logiciels et projets créatifs.' : lang === 'ru' ? 'Официальный портал Frame Industries: цифровые технологии, программное обеспечение и творческие проекты.' : 'Official Frame Industries portal for digital technology, software and creative projects.';
    if (select) select.value = manual ? lang : 'auto';
  }
  const initial = manual && supported.includes(manual) ? manual : detected;
  apply(initial);
  if (select) select.addEventListener('change', () => {
    manual = select.value === 'auto' ? '' : select.value;
    if (manual) localStorage.setItem('frame-language', manual); else localStorage.removeItem('frame-language');
    apply(manual || detected);
    if (select) select.value = manual || 'auto';
  });
})();