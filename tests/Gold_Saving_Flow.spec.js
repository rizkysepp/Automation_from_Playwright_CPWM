import {test, expect} from '@playwright/test';

test('Calculator flow', async ({page}) => {
    await page.goto('https://initial-inquiry-pjs4.bolt.host/login');
    await expect(page.locator('h2')).toHaveText('CPWM');

    await page.locator('#email').fill(process.env.EMAIL_OR_USERNAME);
    await page.locator('#password').fill(process.env.PASSWORD);
     const captchaText = await page.locator('label').filter({
  hasText: 'Captcha'
}).textContent();

const match = captchaText.match(/(\d+)\s*([+\-*/])\s*(\d+)/);

if (match) {
  const num1 = parseInt(match[1]);
  const operator = match[2];
  const num2 = parseInt(match[3]);

  let result;

  switch(operator) {
    case '+':
      result = num1 + num2;
      break;
    case '-':
      result = num1 - num2;
      break;
    case '*':
      result = num1 * num2;
      break;
    case '/':
      result = num1 / num2;
      break;
    default:
        throw new Error('invalid captcha. Please Try again');
  }

  await page.locator('input[placeholder="Answer"]').fill(
    result.toString()
  );
}
    await page.getByText('Login').click();
    await expect(page).toHaveURL(/dashboard/);  
    await page.locator('(//button[contains(@class, "w-full")])[1]').click();
    /*
    await page.locator('//span[text()="Gold Saving"]').click();
    await expect(page.locator('h1')).toHaveText('Gold Saving Products');

    //Antam Gold Saving
    await page.locator('//a[@href="/gold-detail/g1"]').click();
    await page.locator('(//button[contains(@class,"gap-2")])[3]').click();
    await page.locator('//input[contains(@class,"px-3")]').fill('500');
    await page.locator('//select[contains(@class,"px-3")]').click();
    await page.locator('//select[contains(@class,"px-3")]').selectOption({label: 'Bank BCA'});
    await page.locator('//input[contains(@class,"w-4")]').check();
*/

     



    await page.pause();

})
