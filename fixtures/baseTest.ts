import {test as base,expect} from '@playwright/test'
import {LoginPage} from '../pages/LoginPage'
import {HomePage} from '../pages/HomePage'
import { BrowserPage } from '../pages/BrowserPage';
// Define custom test fixtures
type MyFixtures = {
  loginPage: LoginPage;
  homePage:HomePage;
  browserPage:BrowserPage;
};
// Extend the base test with custom fixtures
export const test = base.extend<MyFixtures>({
  loginPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);
    await use(loginPage);
  },
  homePage: async ({ page }, use) => {
    const homePage = new HomePage(page);
    await use(homePage);
  }

  ,
  browserPage: async({page},use)=>{
    const browserPage= new BrowserPage(page);
    await use(browserPage)
  }

});

export {expect};
