import { Page, Locator, expect } from '@playwright/test';
import { PlaygroundSection } from '../test-data/testData';

export class TestPlaygroundPage {

    readonly page: Page;

    // Navigation
    readonly testNavigation: Locator;
    readonly basicActionsNavigation: Locator;

    // Basic Actions
    readonly clickButton: Locator;
    readonly doubleClickButton: Locator;
    readonly contextArea: Locator;
    readonly disabledButton: Locator;
    readonly enableButton: Locator;
    readonly targetButton: Locator;
    readonly dynamicButton: Locator;

    constructor(page: Page) {

        this.page = page;

        // Navigation
        this.testNavigation = page.getByRole('navigation', {
            name: 'Main'
        }).getByRole('link', {
            name: 'Test',
            exact: true
        });

        this.basicActionsNavigation =
            page.getByTestId('test-nav-basic-actions');

        // Basic Actions
        this.clickButton =
            page.getByTestId('test-click-button');

        this.doubleClickButton =
            page.getByTestId('test-double-click-button');

        this.contextArea =
            page.getByTestId('test-context-area');

        this.disabledButton =
            page.getByTestId('test-disabled-button');

        this.enableButton =
            page.getByTestId('test-enable-button');

        this.targetButton =
            page.getByTestId('test-target-button');

        this.dynamicButton =
            page.getByTestId('test-dynamic-button');
    }

    getByTestId(testId: string): Locator {
        return this.page.getByTestId(testId);
    }

    async navigateToPlayground() {
        await this.page.goto('/test', {
            waitUntil: 'domcontentloaded'
        });

        await expect(
            this.page.getByRole('heading', {
                name: 'Automation Testing Playground'
            })
        ).toBeVisible();
    }

    async navigateToSection(section: PlaygroundSection) {
        await this.getByTestId(section.navigationTestId).click();

        await expect(
            this.getByTestId(section.sectionTestId).getByRole('heading', {
                level: 2
            })
        ).toHaveText(section.title);
    }

    async fill(testId: string, value: string) {
        await this.getByTestId(testId).fill(value);
    }

    async selectOption(testId: string, value: string) {
        await this.getByTestId(testId).selectOption(value);
    }

    async navigateToApplication() {

        await this.page.goto(
            'https://techwithsuresh.lovable.app/',
            {
                waitUntil: 'domcontentloaded'
            }
        );
    }

    async navigateToTestPlayground() {

        await this.testNavigation.click();

        await expect(this.page).toHaveURL(
            'https://techwithsuresh.lovable.app/test'
        );
    }

    async navigateToBasicActions() {

        await this.basicActionsNavigation.click();

        await expect(
            this.page.getByTestId('section-basic-actions')
        ).toBeVisible();
    }
}