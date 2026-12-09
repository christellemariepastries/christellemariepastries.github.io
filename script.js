const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#primary-navigation");
const languageButtons = document.querySelectorAll("[data-language]");

const translations = {
  en: {
    title: "Christelle Matsuda — Pastry Chef in Lyon",
    "meta.description": "Christelle Matsuda, also known as Christelle Marie Dubois-Matsuda, is a Lyon pastry chef creating viennoiserie, tarts, entremets, celebration cakes, and plated desserts.",
    "meta.ogTitle": "Christelle Matsuda — Pastry Chef in Lyon",
    "meta.ogDescription": "Meet Christelle Matsuda, Lyon pastry chef and maker of custom desserts for celebrations, weddings, and events.",
    skip: "Skip to content",
    "home.label": "Christelle Marie, home",
    "language.label": "Select language",
    "brand.caption": "PASTRY CHEF · ARTISAN",
    menu: "Menu",
    "nav.label": "Main navigation",
    "nav.story": "My story",
    "nav.approach": "My approach",
    "nav.orders": "Custom orders",
    "hero.eyebrow": "Christelle Matsuda · Lyon, France · Pastry chef since 2011",
    "hero.title1": "A life in pastry.",
    "hero.title2": "Flavour, in ",
    "hero.title3": "focus.",
    "hero.intro": "Born in Lyon in 1988, I studied languages before finding my way to pastry at 22. I’ve stayed in this precise, hands-on craft ever since.",
    "hero.link": "My story",
    "hero.note1": "Made slowly,",
    "hero.note2": "shared gladly.",
    "hero.imageAlt": "Golden, freshly baked pastries arranged on a bakery tray",
    "hero.caption": "MADE WITH CARE IN LYON",
    "hero.stamp1": "MADE",
    "hero.stamp2": "WITH",
    "hero.stamp3": "LOVE",
    "story.kicker": "A note from Christelle",
    "story.eyebrow": "From languages to pastry",
    "story.title1": "A different kind",
    "story.title2": "of ",
    "story.title3": "language.",
    "story.lead": "I’m Christelle Marie Dubois-Matsuda, also known as Christelle Matsuda. Born in Lyon in 1988, I studied languages at university before pastry.",
    "story.paragraph1": "At 22, I changed direction and began training for the precise, hands-on work of pastry. I earned my CAP Pâtissier in Lyon, and since 2011 I’ve worked in pastry kitchens and shops — from early-morning viennoiserie to celebration pieces.",
    "story.paragraph2": "Today, I make custom desserts for celebrations, weddings, and small events in Lyon and the surrounding region.",
    "story.imageAlt": "A baker's hands preparing delicate pastries",
    "story.imageCaption": "Made with care in Lyon.",
    "specialties.eyebrow": "Made for the moment",
    "specialties.title1": "A few of my ",
    "specialties.title2": "favourites.",
    "specialties.viennoiserie": "Viennoiserie",
    "specialties.tarts": "Tarts",
    "specialties.cakes": "Celebration cakes",
    "specialties.plated": "Plated desserts",
    "timeline.eyebrow": "The path so far",
    "timeline.title1": "A little ",
    "timeline.title2": "background.",
    "timeline.date1": "Since 2011",
    "timeline.title3": "Pastry kitchens & shops",
    "timeline.description1": "More than fifteen years in pastry, from morning viennoiserie to celebration pieces.",
    "timeline.description2": "French pastry diploma, pastry school in Lyon.",
    "timeline.title4": "Languages",
    "timeline.description3": "Bachelor’s degree in languages, university in Lyon.",
    "philosophy.eyebrow": "My pastry philosophy",
    "philosophy.title1": "Let one good flavour",
    "philosophy.title2": "do the ",
    "philosophy.title3": "talking.",
    "philosophy.intro": "I keep the rules simple: good butter, restraint with sugar, and a dessert built around one flavour that tastes like what it says.",
    "philosophy.butterTitle": "Good butter",
    "philosophy.butterText": "A considered foundation for flavour, texture, and the pleasure of a really good bite.",
    "philosophy.sugarTitle": "Less, but better",
    "philosophy.sugarText": "Sugar has its place. It shouldn’t get in the way of everything else.",
    "philosophy.flavourTitle": "One clear flavour",
    "philosophy.flavourText": "A dessert should taste like what it says — no guesswork required.",
    "closing.eyebrow": "Made to be shared",
    "closing.title1": "Something to",
    "closing.title2": "celebrate?",
    "closing.note": "I take custom orders for celebrations, weddings, and small events in Lyon and the surrounding region.",
    "closing.link": "Get to know my work",
    "footer.note": "Custom pastry in Lyon & the surrounding region.",
    "footer.top": "Back to top"
  },
  fr: {
    title: "Christelle Matsuda — Cheffe pâtissière à Lyon",
    "meta.description": "Christelle Matsuda, aussi connue sous le nom de Christelle Marie Dubois-Matsuda, est cheffe pâtissière à Lyon. Viennoiseries, tartes, entremets, gâteaux de fête et desserts à l’assiette.",
    "meta.ogTitle": "Christelle Matsuda — Cheffe pâtissière à Lyon",
    "meta.ogDescription": "Découvrez Christelle Matsuda, cheffe pâtissière lyonnaise et créatrice de desserts sur mesure pour vos célébrations, mariages et événements.",
    skip: "Aller au contenu",
    "home.label": "Accueil de Christelle Marie",
    "language.label": "Choisir la langue",
    "brand.caption": "PÂTISSIÈRE · ARTISAN",
    menu: "Menu",
    "nav.label": "Navigation principale",
    "nav.story": "Mon parcours",
    "nav.approach": "Ma philosophie",
    "nav.orders": "Commandes sur mesure",
    "hero.eyebrow": "Christelle Matsuda · Lyon · Cheffe pâtissière depuis 2011",
    "hero.title1": "Toute une vie",
    "hero.title2": "en ",
    "hero.title3": "pâtisserie.",
    "hero.intro": "Née à Lyon en 1988, j’ai d’abord étudié les langues avant de me tourner vers la pâtisserie à 22 ans. Depuis, je n’ai jamais quitté ce métier de précision et de geste.",
    "hero.link": "Mon parcours",
    "hero.note1": "Façonné avec soin,",
    "hero.note2": "à partager avec joie.",
    "hero.imageAlt": "Des viennoiseries dorées tout juste sorties du four, disposées sur une plaque",
    "hero.caption": "FAIT AVEC SOIN À LYON",
    "hero.stamp1": "FAIT",
    "hero.stamp2": "AVEC",
    "hero.stamp3": "AMOUR",
    "story.kicker": "Quelques mots de Christelle",
    "story.eyebrow": "Des langues à la pâtisserie",
    "story.title1": "D’une langue",
    "story.title2": "à l’",
    "story.title3": "autre.",
    "story.lead": "Je suis Christelle Marie Dubois-Matsuda, aussi connue sous le nom de Christelle Matsuda. Née à Lyon en 1988, j’ai étudié les langues à l’université avant la pâtisserie.",
    "story.paragraph1": "À 22 ans, j’ai changé de voie et commencé à me former à ce métier de précision, tout en gestes. J’ai obtenu mon CAP Pâtissier à Lyon. Depuis 2011, j’ai travaillé en cuisines et boutiques pâtissières, de la viennoiserie du petit matin aux pièces de fête.",
    "story.paragraph2": "Aujourd’hui, je réalise des créations sur mesure pour les célébrations, les mariages et les petits événements à Lyon et dans ses environs.",
    "story.imageAlt": "Les mains d’une pâtissière en train de préparer de délicates pâtisseries",
    "story.imageCaption": "Confectionné avec soin à Lyon.",
    "specialties.eyebrow": "Pour chaque occasion",
    "specialties.title1": "Quelques-unes de mes ",
    "specialties.title2": "spécialités.",
    "specialties.viennoiserie": "Viennoiseries",
    "specialties.tarts": "Tartes",
    "specialties.cakes": "Gâteaux de fête",
    "specialties.plated": "Desserts à l’assiette",
    "timeline.eyebrow": "Mon parcours",
    "timeline.title1": "Quelques ",
    "timeline.title2": "repères.",
    "timeline.date1": "Depuis 2011",
    "timeline.title3": "Cuisines et boutiques pâtissières",
    "timeline.description1": "Plus de quinze ans dans la pâtisserie, de la viennoiserie du matin aux pièces de fête.",
    "timeline.description2": "CAP Pâtissier, formation en pâtisserie à Lyon.",
    "timeline.title4": "Langues",
    "timeline.description3": "Licence en langues, université à Lyon.",
    "philosophy.eyebrow": "Ma philosophie de la pâtisserie",
    "philosophy.title1": "Une saveur juste",
    "philosophy.title2": "qui se ",
    "philosophy.title3": "révèle.",
    "philosophy.intro": "Ma règle est simple : du bon beurre, peu de sucre et un dessert construit autour d’une seule saveur, fidèle à ce qu’elle promet.",
    "philosophy.butterTitle": "Du bon beurre",
    "philosophy.butterText": "Une base choisie avec soin pour le goût, la texture et le plaisir d’une belle bouchée.",
    "philosophy.sugarTitle": "Moins de sucre, plus de goût",
    "philosophy.sugarText": "Le sucre a sa place, sans prendre le dessus sur le reste.",
    "philosophy.flavourTitle": "Une saveur, sans détour",
    "philosophy.flavourText": "Un dessert doit avoir le goût annoncé — sans équivoque.",
    "closing.eyebrow": "Le plaisir de partager",
    "closing.title1": "Une occasion à",
    "closing.title2": "célébrer ?",
    "closing.note": "Je prends des commandes sur mesure pour les célébrations, les mariages et les petits événements à Lyon et dans ses environs.",
    "closing.link": "Découvrir mon univers",
    "footer.note": "Pâtisseries sur mesure à Lyon et dans ses environs.",
    "footer.top": "Retour en haut de page"
  }
};

function setLanguage(language) {
  const content = translations[language];
  if (!content) return;

  document.documentElement.lang = language;
  document.title = content.title;
  document.querySelectorAll("[data-i18n-content]").forEach((element) => {
    element.content = content[element.dataset.i18nContent];
  });

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    element.textContent = content[element.dataset.i18n];
  });
  document.querySelectorAll("[data-i18n-alt]").forEach((element) => {
    element.alt = content[element.dataset.i18nAlt];
  });
  document.querySelectorAll("[data-i18n-aria-label]").forEach((element) => {
    element.setAttribute("aria-label", content[element.dataset.i18nAriaLabel]);
  });
  languageButtons.forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.language === language));
  });
}

menuToggle.addEventListener("click", () => {
  const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isExpanded));
  navigation.classList.toggle("is-open", !isExpanded);
});

navigation.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    menuToggle.setAttribute("aria-expanded", "false");
    navigation.classList.remove("is-open");
  }
});

languageButtons.forEach((button) => {
  button.addEventListener("click", () => setLanguage(button.dataset.language));
});
