import {test,expect} from '@playwright/test';

test.describe('Login Test Cases',async()=>{

    test.beforeAll(async()=>{
        console.log('Starting Login Test Cases');
    });
    test.beforeEach(async({page})=>{
        await page.goto('https://techwithsuresh.lovable.app/shop/login');
    });

    test('Login with valid credentials',async({page})=>{

        test.slow();
        
        await page.fill('#username','demo@shopease.test');
        await page.fill('#password','Demo@123');
        await page.getByTestId('login-submit').click();
        await expect(page).toHaveURL('https://techwithsuresh.lovable.app/shop/dashboard');
    });
    test.fail('Login with invalid credentials',async({page})=>{
        
        await page.fill('#username','invalidUser');
        await page.fill('#password','invalidPassword');
        await page.getByTestId('login-submit').click();
        await expect(page.locator('.error-message')).toHaveText('Invalid username or password');
    });
    test.skip('Login with empty credentials',async({page})=>{
       
        await page.getByTestId('login-submit').click();
        await expect(page.locator('.error-message')).toHaveText('Username and password are required');
    });
    test('Login with SQL injection attempt',async({page})=>{
    
        await page.fill('#username','admin\' OR \'1\'=\'1');
        await page.fill('#password','password');
        await page.getByTestId('login-submit').click();
        await expect(page.locator('.error-message')).toHaveText('Invalid username or password');
    });
    test.afterEach(async({page})=>{
        await page.screenshot({path:`screenshots/${Date.now()}.png`});
    });
    test.afterAll(async()=>{
        console.log('Completed Login Test Cases');
    })


})