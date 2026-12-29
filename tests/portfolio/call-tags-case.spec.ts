import {test, expect} from "@playwright/test";

test ('1.01 Кнопка "Разобрать случай с тегами" есть и работает', async ({page})=> {
   await page.goto('http://127.0.0.1:4325/ru/');

   const button = page.getByRole("link", {name: 'Разобрать случай с тегами'});
   
   await expect(button).toBeEnabled();
   await expect(button).toBeVisible();

   await button.click();

   await expect(page.getByRole("heading", {name: 'Куда пропали теги разговора?'})).toBeVisible();
})

test ('1.02 Выбор русской локализации ведёт на русскую версию сайта', async ({page})=> {
   await page.goto('http://127.0.0.1:4325/');

   const ru_button = page.getByRole("link", {name: 'Русский'});

   await expect(ru_button).toBeEnabled();
   await expect(ru_button).toBeVisible();

   await ru_button.click();

   await expect(page).toHaveURL("http://127.0.0.1:4325/ru/");

   const button = page.getByRole("link", {name: 'Разобрать случай с тегами'});

   await expect(button).toBeEnabled();
   await expect(button).toBeVisible();
})

test ('1.03 Выбор английской локализации ведёт на английскую версию сайта', async ({page})=> {
   await page.goto('http://127.0.0.1:4325/');

   const en_button = page.getByRole("link", {name: 'English'});

   await expect(en_button).toBeEnabled();
   await expect(en_button).toBeVisible();

   await en_button.click();

   await expect(page).toHaveURL("http://127.0.0.1:4325/en/");

   const button = page.getByRole("link", {name: 'Explore the missing tags case'});

   await expect(button).toBeEnabled();
   await expect(button).toBeVisible();
}) 