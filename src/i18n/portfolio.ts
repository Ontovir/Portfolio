export const languages = [
  { code: "ru", label: "Русский" },
  { code: "en", label: "English" },
] as const;

export type Locale = (typeof languages)[number]["code"];

export const portfolio = {
  ru: {
    brand: "Портфолио QA",
    home: "Портфолио QA — главная страница",
    skip: "К основному содержанию",
    languages: "Язык сайта",
    sections: "Разделы",
    caseLink: "Кейс",
    experienceLink: "Опыт",
    contactTitle: "Связь",
    hero: {
      label: "Портфолио",
      experience: "Тестировал телефонию и речевую аналитику, в том числе интеграцию с CRM. Работал с UI-автотестами и проверками API.",
      action: "Разобрать случай с тегами",
      contactAction: "Связаться",
    },
    case: {
      title: "Куда пропали теги разговора?",
      scenario: "Учебная ситуация",
      call: "звонок",
      numberPrefix: "№",
      intro: "Руководитель группы решает, нужно ли повторно связаться с клиентом. Звонок один и тот же, но теги, которые видны в аналитике, в карточке CRM не отображаются.",
      analytics: "Речевая аналитика",
      tags: [
        { label: "Предложена услуга" },
        { label: "Клиент недоволен", tone: "negative" },
      ],
      noTags: "Теги не отображаются",
      question: "Достаточно ли этого, чтобы завести дефект?",
      analysisLink: "Сразу к разбору",
      analysisTitle: "Разбор",
      conclusion: "Чтобы понять, есть ли дефект, сначала нужно выяснить, должна ли эта версия передавать теги в CRM. Если передача обязательна, следующий вопрос — теги не дошли до CRM или дошли, но не отображаются?",
      workTitle: "Как я уточнил требования",
      work: [
        "Когда я пересматривал регрессионные проверки интеграции, из документации было неясно, передаются ли теги из речевой аналитики в CRM. Я уточнил, что принимающая сторона ожидает теги с привязкой к конкретному звонку, и поднял вопрос с ответственным за продукт. Передача планировалась, но срок выпуска оставался открытым.",
        "Я зафиксировал вопрос в документации, составил новый тест-план интеграции и передал его релизной команде. Проверки передачи тегов я вынес в приложение к тест-плану. В приложении было описано, когда включать этот блок в релизный прогон в зависимости от решения команды.",
      ],
      recordingNote: "Запись учебного прогона ещё не опубликована. Текстовый разбор доступен.",
      signature: "Арбузный Геофронт © 2026",
    },
  },
  en: {
    brand: "QA Portfolio",
    home: "QA Portfolio — home",
    skip: "Skip to main content",
    languages: "Site language",
    sections: "Sections",
    caseLink: "Case study",
    experienceLink: "Experience",
    contactTitle: "Contact",
    hero: {
      label: "Portfolio",
      experience: "I tested telephony and speech analytics, including CRM integration. I worked with automated UI tests and API checks.",
      action: "Explore the missing tags case",
      contactAction: "Get in touch",
    },
    case: {
      title: "Where did the call tags go?",
      scenario: "Demo scenario",
      call: "call",
      numberPrefix: "#",
      intro: "A team lead is deciding whether to follow up with a customer. Both records are for the same call, but the tags visible in speech analytics do not appear in the CRM record.",
      analytics: "Speech analytics",
      tags: [
        { label: "Service offered" },
        { label: "Customer dissatisfied", tone: "negative" },
      ],
      noTags: "No tags are displayed",
      question: "Is this enough to report a bug?",
      analysisLink: "Jump to the analysis",
      analysisTitle: "Analysis",
      conclusion: "To tell whether this is a bug, first check whether this release is supposed to send tags to the CRM. If it is, the next question is whether the tags never reached the CRM or reached it but are not displayed.",
      workTitle: "How I clarified the requirements",
      work: [
        "While reviewing regression coverage for the integration, I found that the documentation did not say clearly whether speech analytics tags were sent to the CRM. I clarified that the receiving system expected the tags to be linked to a specific call and raised the question with the person responsible for the product. Tag delivery was planned, but no release date had been set.",
        "I documented the question, wrote a new integration test plan and handed it over to the release team. I put the tag delivery checks in an appendix to the test plan. The appendix explained when to include these checks in the release test run, depending on the team's decision.",
      ],
      recordingNote: "The recorded demo run hasn’t been published yet. You can still read the analysis.",
      signature: "Watermelon Geofront © 2026",
    },
  },
};
