import {Page , Locator, expect,chromium} from '@playwright/test';

export class BrowserPage {
    readonly page: Page;
    constructor(page: Page) {
        this.page = page;
    
    
    }


    async OpenBrowserContextPage()
    {
        const browser = await chromium.launch();
        const context= await browser.newContext();
        const page= await context.newPage();
    }


}