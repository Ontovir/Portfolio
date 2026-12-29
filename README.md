# QA Automation Portfolio · TypeScript & Playwright

[Русский](#ru) · [English](#en)

<a id="ru"></a>
## Русский

Проект двуязычного портфолио QA Automation Engineer. Центральный вопрос: **в речевой аналитике есть теги разговора, а в CRM их нет. Достаточно ли этого, чтобы завести дефект?**

Планируем показать путь от неоднозначного требования до автоматической проверки и разбора её падения. Для демонстрации предусмотрены вымышленная CRM, синтетические звонки и отдельный учебный HTTP API на Rust.

**Статус:** статический сайт на Astro включает главную страницу, кейс о тегах разговора и текстовый разбор на русском и английском. Учебный API, автотесты и запись прогона пока в плане. Сайт не опубликован.

### Локальная сборка

Из корня проекта, с Node.js 24 LTS и npm (проверено на Node.js 24.24.0 и npm 11.21.3):

```sh
npm ci
npm run build
npm run preview -- --host 127.0.0.1 --port 4321
```

Astro собирает пять статических страниц в `dist/`: [выбор языка](http://127.0.0.1:4321/), главные [RU](http://127.0.0.1:4321/ru/) и [EN](http://127.0.0.1:4321/en/), кейс [RU](http://127.0.0.1:4321/ru/case/) и [EN](http://127.0.0.1:4321/en/case/). Чтобы проверить прямой переход к выводу, откройте [разбор](http://127.0.0.1:4321/ru/case/#analysis), обновите страницу и переключите язык. В Windows PowerShell вместо `npm` можно использовать `npm.cmd`.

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

**Status:** the static Astro site includes a home page, the call tags case study, and its written analysis in Russian and English. The demo API, automated tests, and recorded run are planned. The site is not deployed. The [case brief](docs/product/CASE.md) is in Russian.

### Local build

From the project root with Node.js 24 LTS and npm (verified with Node.js 24.24.0 and npm 11.21.3):

```sh
npm ci
npm run build
npm run preview -- --host 127.0.0.1 --port 4321
```

Astro builds five static pages in `dist/`: the [language picker](http://127.0.0.1:4321/), the [Russian](http://127.0.0.1:4321/ru/) and [English](http://127.0.0.1:4321/en/) home pages, and the [Russian](http://127.0.0.1:4321/ru/case/) and [English](http://127.0.0.1:4321/en/case/) case study pages. To check the direct link, open the [analysis](http://127.0.0.1:4321/en/case/#analysis), reload the page, and switch languages. In Windows PowerShell, you can use `npm.cmd` in place of `npm`.
