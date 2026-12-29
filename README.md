# QA Automation Portfolio · TypeScript & Playwright

[Русский](#ru) · [English](#en)

<a id="ru"></a>
## Русский

Проект двуязычного портфолио QA Automation Engineer. Центральный вопрос: **в речевой аналитике есть теги разговора, а в CRM их нет. Достаточно ли этого, чтобы завести дефект?**

Планируем показать путь от неоднозначного требования до автоматической проверки и разбора её падения. Для демонстрации предусмотрены вымышленная CRM, синтетические звонки и отдельный учебный HTTP API на Rust.

**Статус:** готова статическая основа сайта на Astro с первым экраном на русском и английском. Кейс на сайте, учебный API и автотесты пока в плане. Сайт не опубликован.

### Локальная сборка

Из корня проекта, с Node.js 24 LTS и npm (проверено на Node.js 24.24.0 и npm 11.21.3):

```sh
npm ci
npm run build
npm run preview -- --host 127.0.0.1 --port 4321
```

Astro собирает `src/pages/ru/index.astro` и `src/pages/en/index.astro` в `dist/ru/index.html` и `dist/en/index.html`. Откройте [русскую версию](http://127.0.0.1:4321/ru/) и [английскую версию](http://127.0.0.1:4321/en/) и проверьте переход между ними. В Windows PowerShell вместо `npm` можно использовать `npm.cmd`.

| Что посмотреть | Документ |
|---|---|
| Зачем нужен сайт и как будем оценивать результат | [Цели и границы](docs/project/VISION.md) |
| Как устроен главный кейс | [Продуктовая задача](docs/product/CASE.md) · [Проект API](docs/product/API.md) |
| Что увидит посетитель | [Структура и тексты](docs/design/EXPERIENCE.md) · [Визуальная система](docs/design/VISUAL.md) |
| Где выполняются тесты и что попадёт на сайт | [Архитектура](docs/architecture/SYSTEM.md) · [Стратегия проверок](docs/testing/STRATEGY.md) |
| Почему выбраны технологии и границы проекта | [Журнал решений](docs/decisions/README.md) |
| Подготовка к публикации | [GitHub Pages](docs/deployment/PAGES.md) |

<a id="en"></a>
## English

A bilingual QA automation portfolio. The main case starts with a question: **a call has tags in speech analytics but none in the CRM. Is that enough to report a bug?**

The planned walkthrough covers requirements, risk-based test design, a Playwright check and failure analysis. It will use synthetic data and a fictional CRM. The proposed stack is Astro, TypeScript, Playwright and a Rust API built with Axum. GitHub Actions will run the checks; GitHub Pages will serve the static site and selected evidence from completed runs.

**Status:** the static Astro foundation has a first screen in Russian and English. The site case study, demo API, and automated tests are planned. The site is not deployed. The [case brief](docs/product/CASE.md) is in Russian.

### Local build

From the project root with Node.js 24 LTS and npm (verified with Node.js 24.24.0 and npm 11.21.3):

```sh
npm ci
npm run build
npm run preview -- --host 127.0.0.1 --port 4321
```

Astro builds `src/pages/ru/index.astro` and `src/pages/en/index.astro` into `dist/ru/index.html` and `dist/en/index.html`. Open the [Russian page](http://127.0.0.1:4321/ru/) and the [English page](http://127.0.0.1:4321/en/) and check the links between them. In Windows PowerShell, you can use `npm.cmd` in place of `npm`.
