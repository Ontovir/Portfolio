import {test, expect} from "@playwright/test";

test ('1.01 Кнопка "Разобрать случай с тегами" есть и работает', async ({page})=> {
   await page.goto('http://127.0.0.1:4325/ru/');

   const button = page.getByRole("link", {name: 'Разобрать случай с тегами'});
   
   await expect(button).toBeEnabled();
   await expect(button).toBeVisible();

   await button.click();

   await expect(page.getByRole("heading", {name: 'Куда пропали теги разговора?'})).toBeVisible();
}) 