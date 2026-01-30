document.getElementById("year").textContent = new Date().getFullYear();

function downloadPDF(){ window.print(); }
window.downloadPDF = downloadPDF;

// RU/EN toggle
const dict = {
  ru: {
    nav_about: "Обо мне",
    nav_skills: "Навыки",
    nav_project: "Проект",
    nav_learning: "Учусь",
    nav_contact: "Контакты",
    kicker: "📍 Кишинев • 🧑‍💻 Trainee / Entry • 📊 Data Analysis",
    roleLine: "Trainee / Junior Data Analyst (Big Data track) • SQL • Python • PySpark",
    summary:
      "Начинающий аналитик данных. Умею чистить и исследовать данные, писать SQL-запросы, " +
      "строить простые витрины/агрегации и оформлять выводы в понятный отчёт. " +
      "Интерес: Big Data инструменты (PySpark) и аккуратные метрики.",
    badge_projects: "pet / учебные",
    badge_tools: "основа аналитики",
    badge_bigdata: "практика в ноутбуке",
    btn_contact: "Связаться",
    btn_pdf: "Скачать PDF",
    contactsTitle: "Контакты",
    locationLine: "Chisinau",
    skillsTitle: "Навыки (под trainee / junior)",
    canDoTitle: "Что уже умею",
    canDoText: "загружать данные, чистить, делать группировки/метрики, искать инсайты, оформлять выводы.",
    formatTitle: "Как оформляю результат",
    formatText: "короткое описание задачи → шаги анализа → таблицы/графики → выводы и следующий шаг.",
    learningTitle: "Сейчас изучаю",
    learn1Title: "Big Data практика",
    learn1Text: "Spark: partitioning, parquet, оптимизация простых джобов (без “сеньорских” обещаний).",
    learn2Title: "SQL глубже",
    learn2Text: "оконные функции, CTE, оптимизация запросов, основы моделирования витрин.",
    learn3Title: "BI / дашборды",
    learn3Text: "Power BI / Tableau (на уровне учебных проектов) — базовые графики и метрики.",
    projectTitle: "Проект",
    projectSubtitle: "Один сильный pet-проект лучше, чем 10 “пустых”. Ниже — твой PySpark notebook.",
    repoTitle: "PySpark E-commerce Events — Fundamental Data Analysis",
    repoStack: "Jupyter Notebook • PySpark • Aggregations • Insights",
    repoDesc:
      "This repository contains a Jupyter notebook demonstrating fundamental data analysis operations using PySpark. " +
      "It processes a sample e-commerce event dataset (own dataset) to extract meaningful insights.",
    doneTitle: "Что сделал",
    doneText:
      "загрузка и подготовка датасета → фильтрация/очистка → агрегации по событиям/пользователям/товарам → " +
      "расчёт базовых метрик и выводов.",
    insightsTitle: "Какие инсайты можно показать",
    insightsText:
      "топ-события, конверсия по шагам, популярные товары/категории, повторные визиты, " +
      "пики активности по времени (если есть timestamp).",
    contactTitle: "Контакты",
    emailTitle: "Почта",
    footerText: "Entry Data Analyst • CV site",
  },
  en: {
    nav_about: "About",
    nav_skills: "Skills",
    nav_project: "Project",
    nav_learning: "Learning",
    nav_contact: "Contacts",
    kicker: "📍 Chisinau • 🧑‍💻 Trainee / Entry • 📊 Data Analysis",
    roleLine: "Trainee / Junior Data Analyst (Big Data track) • SQL • Python • PySpark",
    summary:
      "Entry-level data analyst. I can clean and explore datasets, write SQL queries, " +
      "build simple aggregates/marts, and present insights in a clear report. " +
      "Interested in Big Data tools (PySpark) and solid, measurable metrics.",
    badge_projects: "pet / learning",
    badge_tools: "core analytics",
    badge_bigdata: "notebook practice",
    btn_contact: "Contact me",
    btn_pdf: "Download PDF",
    contactsTitle: "Contacts",
    locationLine: "Chisinau",
    skillsTitle: "Skills (trainee / junior)",
    canDoTitle: "What I can do",
    canDoText: "load data, clean it, compute aggregates/metrics, find insights, and present conclusions.",
    formatTitle: "How I present results",
    formatText: "short task description → analysis steps → tables/charts → conclusions and next steps.",
    learningTitle: "Currently learning",
    learn1Title: "Big Data practice",
    learn1Text: "Spark: partitioning, parquet, simple job optimization (no senior claims).",
    learn2Title: "Deeper SQL",
    learn2Text: "window functions, CTE, query optimization basics, building simple data marts.",
    learn3Title: "BI / dashboards",
    learn3Text: "Power BI / Tableau (learning projects) — basic charts and metrics.",
    projectTitle: "Project",
    projectSubtitle: "One strong pet project is better than 10 empty ones. Here is my PySpark notebook.",
    repoTitle: "PySpark E-commerce Events — Fundamental Data Analysis",
    repoStack: "Jupyter Notebook • PySpark • Aggregations • Insights",
    repoDesc:
      "This repository contains a Jupyter notebook demonstrating fundamental data analysis operations using PySpark. " +
      "It processes a sample e-commerce event dataset (own dataset) to extract meaningful insights.",
    doneTitle: "What I did",
    doneText:
      "load and prepare the dataset → filtering/cleaning → aggregations by events/users/items → " +
      "basic metrics and conclusions.",
    insightsTitle: "Insights I can show",
    insightsText:
      "top events, funnel conversion, popular products/categories, repeat visits, " +
      "activity peaks over time (if timestamps exist).",
    contactTitle: "Contacts",
    emailTitle: "Email",
    footerText: "Entry Data Analyst • CV site",
  }
};

let lang = "ru";
const langBtn = document.getElementById("langBtn");

function applyLang(l){
  lang = l;
  document.documentElement.lang = (l === "ru" ? "ru" : "en");

  document.querySelectorAll("[data-i18n]").forEach(el=>{
    const key = el.getAttribute("data-i18n");
    if(dict[l][key]) el.textContent = dict[l][key];
  });

  langBtn.textContent = (l === "ru" ? "EN" : "RU");
}

langBtn.addEventListener("click", ()=>{
  applyLang(lang === "ru" ? "en" : "ru");
});

applyLang("ru");
