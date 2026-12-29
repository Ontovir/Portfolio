# QA Automation Portfolio · TypeScript & Playwright

[Русский](#ru) · [English](#en)

<a id="ru"></a>
## Русский

Проект двуязычного портфолио QA Automation Engineer. Центральный вопрос: **в речевой аналитике есть теги разговора, а в CRM их нет. Достаточно ли этого, чтобы завести дефект?**

Планируем показать путь от неоднозначного требования до автоматической проверки и разбора её падения. Для демонстрации предусмотрены вымышленная CRM, синтетические звонки и отдельный учебный HTTP API на Rust.

**Статус: проектирование.** На GitHub доступна проектная документация. Сайт, API и автотесты ещё не реализованы; сайт на GitHub Pages не опубликован. Команд запуска и результатов прогонов пока нет.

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

A bilingual QA automation portfolio in the design phase. The main case starts with a question: **a call has tags in speech analytics but none in the CRM. Is that enough to report a bug?**

The planned walkthrough covers requirements, risk-based test design, a Playwright check and failure analysis. It will use synthetic data and a fictional CRM. The proposed stack is Astro, TypeScript, Playwright and a Rust API built with Axum. GitHub Actions will run the checks; GitHub Pages will serve the static site and selected evidence from completed runs.

The design documents are available on GitHub. The site, API and automated tests are still planned, and the site is not deployed to GitHub Pages. There are no run commands or test results yet. The [case brief](docs/product/CASE.md) is in Russian.
