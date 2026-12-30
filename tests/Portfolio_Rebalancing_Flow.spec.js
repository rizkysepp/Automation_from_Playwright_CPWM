import {test, expect} from '@playwright/test';  

test('Portfolio Rebalancing flow', async ({page}) => {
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
    await page.getByRole('button', { name: 'Portfolio', exact: true })
    .filter({ visible: true })
    .click();


    await page.getByText('Review Rebalancing').click();
    await expect(page.locator('h1')).toHaveText('Review Rebalancing');
    // First Portfolio
    await page.locator('(//button[contains(@class, "px-4")])[1]').click(); 
    await page.getByText('Apply Plan').click();
    await page.locator('(//button[contains(@class, "inline-flex")])[5]').click();

    /*
    await page.locator('(//button[contains(@class, "px-4")])[2]').click(); 
    await page.locator('(//button[contains(@class, "px-4")])[3]').click(); 
    await page.locator('(//button[contains(@class, "px-4")])[4]').click(); 
    */







    await page.pause();



})
