# QA Automation Portfolio · TypeScript & Playwright

[Русский](#ru) · [English](#en)

<a id="ru"></a>
## Русский

Проект двуязычного портфолио QA Automation Engineer. Центральный вопрос: **в речевой аналитике есть теги разговора, а в CRM их нет. Достаточно ли этого, чтобы завести дефект?**

Планируем показать путь от неоднозначного требования через тест-дизайн на основе рисков до проверки на Playwright и разбора её падения. Для демонстрации предусмотрены вымышленная CRM, синтетические звонки и учебный HTTP API на Rust с Axum. Проверки планируем запускать в GitHub Actions, а статический сайт и отобранные материалы учебного прогона — разместить на GitHub Pages.

**Статус:** локально доступен статический сайт на Astro: выбор языка, главные страницы и страницы кейса о тегах разговора с текстовым разбором в обеих локалях. Есть локальные UI-тесты Playwright. Учебный API, запись прогона и CI пока в плане. Сайт не опубликован.

### Локальная сборка

Рекомендуется Node.js 24 LTS. В метаданных проекта указан Node.js `>=22.23.4`, а Astro также объявляет требование npm `>=9.6.5`. Локальная сборка проверена на Node.js 24.24.0 и npm 11.21.3.

Выполните из корня проекта:

```sh
npm ci
npm run build
npm run preview -- --host 127.0.0.1 --port 4321
```

Astro собирает пять статических страниц в `dist/`: [выбор языка](http://127.0.0.1:4321/), главные [RU](http://127.0.0.1:4321/ru/) и [EN](http://127.0.0.1:4321/en/), кейс [RU](http://127.0.0.1:4321/ru/case/) и [EN](http://127.0.0.1:4321/en/case/). Чтобы проверить прямой переход к выводу, откройте [разбор](http://127.0.0.1:4321/ru/case/#analysis), обновите страницу и переключите язык. В Windows PowerShell вместо `npm` можно использовать `npm.cmd`.

### Локальные UI-тесты

После `npm ci` установите Chromium для Playwright:

```sh
npm exec -- playwright install chromium
```

В [наборе Playwright](tests/portfolio/call-tags-case.spec.ts) три UI-теста:

- Выбор «Русский» и «English» на `/` проверяется отдельно для каждого языка: открывается соответствующая главная (`/ru/` или `/en/`), и на ней видна ссылка на кейс на выбранном языке.
- Переход с `/ru/` по ссылке «Разобрать случай с тегами» открывает кейс с видимым заголовком «Куда пропали теги разговора?».

Запустите `npm test` из корня проекта. Playwright соберёт сайт, запустит Astro Preview на `127.0.0.1:4325` и остановит его после прогона. Настройки находятся в `playwright.config.ts`. Все три теста прошли локально в Chromium на Node.js 24.24.0 и npm 11.21.3.

| Что посмотреть | Документ |
|---|---|
| Зачем нужен сайт и как будем оценивать результат | [Цели и границы](docs/project/VISION.md) |
| Как устроен главный кейс | [Продуктовая задача](docs/product/CASE.md) · [Проект API](docs/product/API.md) |
| Что увидит посетитель | [Структура и тексты](docs/design/EXPERIENCE.md) · [Визуальная система](docs/design/VISUAL.md) |
| Где запускаются тесты и что попадёт на сайт | [Архитектура](docs/architecture/SYSTEM.md) · [Стратегия проверок](docs/testing/STRATEGY.md) |
| Почему выбраны технологии и границы проекта | [Журнал решений](docs/decisions/README.md) |
| Подготовка к публикации | [GitHub Pages](docs/deployment/PAGES.md) |

<a id="en"></a>
## English

A bilingual QA automation portfolio. The main case starts with a question: **a call has tags in speech analytics but none in the CRM. Is that enough to report a bug?**

The planned walkthrough goes from an ambiguous requirement through risk-based test design to a Playwright check and failure analysis. It will use synthetic calls, a fictional CRM, and a demo HTTP API built with Rust and Axum. The plan is to run checks in GitHub Actions and host the static site and selected evidence from the demo run on GitHub Pages.

**Status:** the static Astro site is available locally. It has a language picker, two home pages, and two versions of the call tags case study with written analysis, one in Russian and one in English. Playwright UI tests run locally. The demo API, recorded run, and CI are planned. The site is not deployed. The [case brief](docs/product/CASE.md) is in Russian.

### Local build

Node.js 24 LTS is recommended. The project metadata declares Node.js `>=22.23.4`, and Astro also declares npm `>=9.6.5`. The local build was verified with Node.js 24.24.0 and npm 11.21.3.

Run from the project root:

```sh
npm ci
npm run build
npm run preview -- --host 127.0.0.1 --port 4321
```

Astro builds five static pages in `dist/`: the [language picker](http://127.0.0.1:4321/), the [Russian](http://127.0.0.1:4321/ru/) and [English](http://127.0.0.1:4321/en/) home pages, and the [Russian](http://127.0.0.1:4321/ru/case/) and [English](http://127.0.0.1:4321/en/case/) case study pages. To check the direct link, open the [analysis](http://127.0.0.1:4321/en/case/#analysis), reload the page, and switch languages. In Windows PowerShell, you can use `npm.cmd` in place of `npm`.

### Local UI tests

After `npm ci`, install Chromium for Playwright:

```sh
npm exec -- playwright install chromium
```

The [Playwright suite](tests/portfolio/call-tags-case.spec.ts) contains three UI tests:

- Separate tests for “Русский” and “English” on `/` check that the correct home page (`/ru/` or `/en/`) opens and shows the case study link in the selected language.
- Following “Разобрать случай с тегами” from `/ru/` opens the case study and shows the heading “Куда пропали теги разговора?”.

Run `npm test` from the project root. Playwright builds the site, starts Astro Preview on `127.0.0.1:4325`, and stops it after the run. The settings are in `playwright.config.ts`. All three tests passed locally in Chromium with Node.js 24.24.0 and npm 11.21.3.
