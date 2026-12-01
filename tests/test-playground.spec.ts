import { test, expect } from '@playwright/test';
import { TestPlaygroundPage } from '../pages/TestPlaygroundPage';
import {
    dropdownCases,
    formInputCases,
    playgroundSections,
    registrationProfile
} from '../test-data/testData';

test.describe('Automation playground', () => {
    test('all component sections can be reached from the section navigation', async ({ page }) => {
        const playground = new TestPlaygroundPage(page);
        await playground.navigateToPlayground();

        for (const section of playgroundSections) {
            await playground.navigateToSection(section);
        }
    });

    test('fills form controls with data-driven values', async ({ page }) => {
        const playground = new TestPlaygroundPage(page);
        await playground.navigateToPlayground();

        const forms = playgroundSections.find(section => section.sectionTestId === 'section-forms');
        if (!forms) {
            throw new Error('Input Fields section is missing from the test data.');
        }

        await playground.navigateToSection(forms);

        for (const field of formInputCases) {
            const input = playground.getByTestId(field.testId);
            await playground.fill(field.testId, field.value);
            await expect(input).toHaveValue(field.value);
        }
    });

    test('selects dropdown values using data-driven cases', async ({ page }) => {
        const playground = new TestPlaygroundPage(page);
        await playground.navigateToPlayground();

        const dropdowns = playgroundSections.find(section => section.sectionTestId === 'section-dropdowns');
        if (!dropdowns) {
            throw new Error('Dropdown section is missing from the test data.');
        }

        await playground.navigateToSection(dropdowns);

        for (const dropdown of dropdownCases) {
            const select = playground.getByTestId(dropdown.testId);
            await playground.selectOption(dropdown.testId, dropdown.value);
            await expect(select).toHaveValue(dropdown.value);
        }
    });

    test('completes the registration form with a reusable profile', async ({ page }) => {
        const playground = new TestPlaygroundPage(page);
        await playground.navigateToPlayground();

        const registration = playgroundSections.find(section => section.sectionTestId === 'section-registration');
        if (!registration) {
            throw new Error('Registration section is missing from the test data.');
        }

        await playground.navigateToSection(registration);
        await playground.fill('test-reg-first-name', registrationProfile.firstName);
        await playground.fill('test-reg-last-name', registrationProfile.lastName);
        await playground.fill('test-reg-email', registrationProfile.email);
        await playground.fill('test-reg-phone', registrationProfile.phone);
        await playground.fill('test-reg-password', registrationProfile.password);
        await playground.fill('test-reg-confirm-password', registrationProfile.password);
        await playground.getByTestId('test-reg-gender-other').check();
        await playground.selectOption('test-reg-experience', registrationProfile.experience);
        await playground.getByTestId('test-reg-skill-playwright').check();
        await playground.getByTestId('test-reg-skill-typescript').check();
        await playground.selectOption('test-reg-country', registrationProfile.country);
        await playground.fill('test-reg-dob', registrationProfile.birthDate);
        await playground.fill('test-reg-address', registrationProfile.address);
        await playground.fill('test-reg-comments', registrationProfile.comments);
        await playground.getByTestId('test-reg-submit').click();

        await expect(playground.getByTestId('test-registration-form')).toContainText(/success|registered/i);
    });
});
