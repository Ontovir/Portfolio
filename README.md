# QA Automation Portfolio · TypeScript & Playwright

[Русский](#ru) · [English](#en)

<a id="ru"></a>
## Русский

Проект двуязычного портфолио QA Automation Engineer. Центральный вопрос: **в речевой аналитике есть теги разговора, а в CRM их нет. Достаточно ли этого, чтобы завести дефект?**

Планируем показать путь от неоднозначного требования через тест-дизайн на основе рисков до проверки на Playwright и разбора её падения. Для демонстрации предусмотрены вымышленная CRM, синтетические звонки и учебный HTTP API на Rust с Axum.

**Сайт:** [ontovir.github.io/Portfolio](https://ontovir.github.io/Portfolio/). Первый выпуск включает выбор языка, главные страницы, кейс о тегах разговора и блок «Связь» с Email и Telegram в обеих локалях. Учебный API и запись прогона пока в плане.

### Локальный запуск

Рекомендуется Node.js 24 LTS. В метаданных проекта указан Node.js `>=22.23.4`, а Astro также объявляет требование npm `>=9.6.5`. Локальная сборка проверена на Node.js 24.24.0 и npm 11.21.3.

Установите зависимости из корня проекта. В Windows PowerShell вместо `npm` можно использовать `npm.cmd`.

```sh
npm ci
```

Запустите Astro Dev для работы над сайтом:

```sh
npm run dev -- --host 127.0.0.1 --port 4321
```

Для просмотра с другого устройства в той же локальной сети запустите сервер с `--host 0.0.0.0` вместо `127.0.0.1`:

```sh
npm run dev -- --host 0.0.0.0 --port 4321
```

Откройте на устройстве адрес **Network** из вывода Astro. Для остановки Astro Dev или Astro Preview нажмите `Ctrl+C` в терминале, где запущен сервер. Если сервер запущен в фоне в Windows, `Get-NetTCPConnection -LocalPort 4321 -State Listen` покажет PID в столбце `OwningProcess`. Убедитесь, что это процесс Astro, и выполните `Stop-Process -Id <PID>`, подставив его номер.

### Просмотр статической сборки

Если Astro Dev занимает порт `4321`, сначала остановите его. Соберите сайт и запустите Astro Preview:

```sh
npm run build
npm run preview -- --host 127.0.0.1 --port 4321
```

Astro собирает пять статических страниц в `dist/`: [выбор языка](http://127.0.0.1:4321/), главные [RU](http://127.0.0.1:4321/ru/) и [EN](http://127.0.0.1:4321/en/), кейс [RU](http://127.0.0.1:4321/ru/case/) и [EN](http://127.0.0.1:4321/en/case/). Чтобы проверить прямой переход к выводу, откройте [разбор](http://127.0.0.1:4321/ru/case/#analysis), обновите страницу и переключите язык.

### Локальные UI-тесты

После `npm ci` установите Chromium для Playwright:

```sh
npm exec -- playwright install chromium
```

В [наборе Playwright](tests/portfolio/call-tags-case.spec.ts) три UI-теста:

- Выбор «Русский» и «English» на `/` проверяется отдельно для каждого языка: открывается соответствующая главная (`/ru/` или `/en/`), и на ней видна ссылка на кейс на выбранном языке.
- Переход с `/ru/` по ссылке «Разобрать случай с тегами» открывает кейс с видимым заголовком «Куда пропали теги разговора?».

Запустите `npm test` из корня проекта. Playwright соберёт сайт, запустит Astro Preview на `127.0.0.1:4325` и остановит его после прогона. Настройки находятся в `playwright.config.ts`. Все три теста прошли локально в Chromium на Node.js 24.24.0 и npm 11.21.3.

### Проверка в GitHub Actions

[Workflow](.github/workflows/ci.yml) автоматически запускает пробную проверку при `push` в `CI_Setup`. Выпуск из `main` запускается вручную. На Ubuntu 24.04 workflow использует Node.js 24.24.0 и npm 11.21.3, устанавливает зависимости через `npm ci` и запускает `npm test -- --workers=1 --forbid-only`. Для выпуска он собирает сайт с префиксом `/Portfolio/`, проверяет маршруты, ресурсы и состав `dist/`, затем публикует проверенную сборку.

В [пробном запуске для `ef0578d`](https://github.com/Ontovir/Portfolio/actions/runs/52611105069) прошли все три теста (`3 passed`) и сверка десяти файлов в `dist/`. Задание `release-dry-run` только записало результат в журнал.

[Первый выпуск `0c44740`](https://github.com/Ontovir/Portfolio/actions/runs/52625011111) успешно опубликован. Без входа в GitHub в Chromium проверены прямые ссылки на все пять страниц, загрузка ресурсов и переключение RU ↔ EN с сохранением `#contact` и `#analysis`. Автор подтвердил, что публичный сайт открывается с телефона.

| Что посмотреть | Документ |
|---|---|
| Зачем нужен сайт и как будем оценивать результат | [Цели и границы](docs/project/VISION.md) |
| Как устроен главный кейс | [Продуктовая задача](docs/product/CASE.md) · [Проект API](docs/product/API.md) |
| Что увидит посетитель | [Структура и тексты](docs/design/EXPERIENCE.md) · [Визуальная система](docs/design/VISUAL.md) |
| Где запускаются тесты и что попадёт на сайт | [Архитектура](docs/architecture/SYSTEM.md) · [Стратегия проверок](docs/testing/STRATEGY.md) |
| Почему выбраны технологии и границы проекта | [Журнал решений](docs/decisions/README.md) |
| Первый выпуск и порядок публикации | [GitHub Pages](docs/deployment/PAGES.md) |

<a id="en"></a>
## English

A bilingual QA automation portfolio. The main case starts with a question: **a call has tags in speech analytics but none in the CRM. Is that enough to report a bug?**

The planned walkthrough goes from an ambiguous requirement through risk-based test design to a Playwright check and failure analysis. It will use synthetic calls, a fictional CRM, and a demo HTTP API built with Rust and Axum.

**Live site:** [ontovir.github.io/Portfolio](https://ontovir.github.io/Portfolio/). The first release includes a language picker, home pages, a call tags case study, and Email and Telegram contacts in both languages. The demo API and recorded run are planned. The [case brief](docs/product/CASE.md) is in Russian.

### Run locally

Node.js 24 LTS is recommended. The project metadata declares Node.js `>=22.23.4`, and Astro also declares npm `>=9.6.5`. The local build was verified with Node.js 24.24.0 and npm 11.21.3.

Install dependencies from the project root. In Windows PowerShell, you can use `npm.cmd` in place of `npm`.

```sh
npm ci
```

Start Astro Dev to work on the site:

```sh
npm run dev -- --host 127.0.0.1 --port 4321
```

To view the site from another device on the same local network, start the server with `--host 0.0.0.0` instead of `127.0.0.1`:

```sh
npm run dev -- --host 0.0.0.0 --port 4321
```

Open the **Network** address printed by Astro on the other device. To stop Astro Dev or Astro Preview, press `Ctrl+C` in the terminal where the server is running. If it runs in the background on Windows, `Get-NetTCPConnection -LocalPort 4321 -State Listen` shows the PID in the `OwningProcess` column. Confirm that it belongs to Astro, then run `Stop-Process -Id <PID>` with that number.

### Preview the static build

If Astro Dev is using port `4321`, stop it first. Build the site and start Astro Preview:

```sh
npm run build
npm run preview -- --host 127.0.0.1 --port 4321
```

Astro builds five static pages in `dist/`: the [language picker](http://127.0.0.1:4321/), the [Russian](http://127.0.0.1:4321/ru/) and [English](http://127.0.0.1:4321/en/) home pages, and the [Russian](http://127.0.0.1:4321/ru/case/) and [English](http://127.0.0.1:4321/en/case/) case study pages. To check the direct link, open the [analysis](http://127.0.0.1:4321/en/case/#analysis), reload the page, and switch languages.

### Local UI tests

After `npm ci`, install Chromium for Playwright:

```sh
npm exec -- playwright install chromium
```

The [Playwright suite](tests/portfolio/call-tags-case.spec.ts) contains three UI tests:

- Separate tests for “Русский” and “English” on `/` check that the correct home page (`/ru/` or `/en/`) opens and shows the case study link in the selected language.
- Following “Разобрать случай с тегами” from `/ru/` opens the case study and shows the heading “Куда пропали теги разговора?”.

Run `npm test` from the project root. Playwright builds the site, starts Astro Preview on `127.0.0.1:4325`, and stops it after the run. The settings are in `playwright.config.ts`. All three tests passed locally in Chromium with Node.js 24.24.0 and npm 11.21.3.

### GitHub Actions checks

The [workflow](.github/workflows/ci.yml) automatically runs trial checks on pushes to `CI_Setup`. Releases from `main` are started manually. The workflow uses Node.js 24.24.0 and npm 11.21.3 on Ubuntu 24.04, installs dependencies with `npm ci`, and runs `npm test -- --workers=1 --forbid-only`. For a release, it builds the site under `/Portfolio/`, checks routes, assets, and the contents of `dist/`, then publishes the checked build.

The [trial run for `ef0578d`](https://github.com/Ontovir/Portfolio/actions/runs/52611105069) reported `3 passed` and verified the ten expected files in `dist/`. The `release-dry-run` job only logged the result.

The [first release, `0c44740`](https://github.com/Ontovir/Portfolio/actions/runs/52625011111), was published successfully. All five direct page URLs, asset loading, and RU ↔ EN switching with `#contact` and `#analysis` preserved were verified in Chromium without signing in to GitHub. The author confirmed that the live site opens on a phone.
