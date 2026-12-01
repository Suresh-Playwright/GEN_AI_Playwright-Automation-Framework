export interface PlaygroundSection {
    title: string;
    navigationTestId: string;
    sectionTestId: string;
}

export const playgroundSections: PlaygroundSection[] = [
    { title: 'Buttons & Actions', navigationTestId: 'test-nav-basic-actions', sectionTestId: 'section-basic-actions' },
    { title: 'Locator Playground', navigationTestId: 'test-nav-locators', sectionTestId: 'section-locators' },
    { title: 'Input Fields', navigationTestId: 'test-nav-forms', sectionTestId: 'section-forms' },
    { title: 'Registration Form', navigationTestId: 'test-nav-registration', sectionTestId: 'section-registration' },
    { title: 'Dropdown Practice', navigationTestId: 'test-nav-dropdowns', sectionTestId: 'section-dropdowns' },
    { title: 'Checkboxes & Radio Buttons', navigationTestId: 'test-nav-checkboxes-radios', sectionTestId: 'section-checkboxes-radios' },
    { title: 'Links Practice', navigationTestId: 'test-nav-links', sectionTestId: 'section-links' },
    { title: 'Mouse Actions', navigationTestId: 'test-nav-mouse-actions', sectionTestId: 'section-mouse-actions' },
    { title: 'Keyboard Practice', navigationTestId: 'test-nav-keyboard-actions', sectionTestId: 'section-keyboard-actions' },
    { title: 'Alerts, Dialogs & Modals', navigationTestId: 'test-nav-alerts', sectionTestId: 'section-alerts' },
    { title: 'Tooltip Practice', navigationTestId: 'test-nav-tooltips', sectionTestId: 'section-tooltips' },
    { title: 'iFrame Practice', navigationTestId: 'test-nav-frames', sectionTestId: 'section-frames' },
    { title: 'Windows & Tabs', navigationTestId: 'test-nav-windows', sectionTestId: 'section-windows' },
    { title: 'Web Table Practice', navigationTestId: 'test-nav-tables', sectionTestId: 'section-tables' },
    { title: 'Dynamic Table & Dynamic Elements', navigationTestId: 'test-nav-dynamic-elements', sectionTestId: 'section-dynamic-elements' },
    { title: 'Selectable Data Table', navigationTestId: 'test-nav-web-elements', sectionTestId: 'section-web-elements' },
    { title: 'Date & Time Practice', navigationTestId: 'test-nav-date-time', sectionTestId: 'section-date-time' },
    { title: 'File Upload Practice', navigationTestId: 'test-nav-file-upload', sectionTestId: 'section-file-upload' },
    { title: 'File Download Practice', navigationTestId: 'test-nav-file-download', sectionTestId: 'section-file-download' },
    { title: 'Drag & Drop Practice', navigationTestId: 'test-nav-drag-drop', sectionTestId: 'section-drag-drop' },
    { title: 'Slider Practice', navigationTestId: 'test-nav-sliders', sectionTestId: 'section-sliders' },
    { title: 'Wait Practice', navigationTestId: 'test-nav-waits', sectionTestId: 'section-waits' },
    { title: 'Hidden Elements', navigationTestId: 'test-nav-hidden', sectionTestId: 'section-hidden' },
    { title: 'Shadow DOM & Web Components', navigationTestId: 'test-nav-shadow-dom', sectionTestId: 'section-shadow-dom' },
    { title: 'Search Practice', navigationTestId: 'test-nav-search', sectionTestId: 'section-search' },
    { title: 'Pagination Practice', navigationTestId: 'test-nav-pagination', sectionTestId: 'section-pagination' },
    { title: 'Tabs & Accordion', navigationTestId: 'test-nav-advanced', sectionTestId: 'section-advanced' },
    { title: 'Authentication Practice', navigationTestId: 'test-nav-authentication', sectionTestId: 'section-authentication' },
    { title: 'E-Commerce Demo', navigationTestId: 'test-nav-ecommerce', sectionTestId: 'section-ecommerce' },
    { title: 'Toasts, Progress & Loading States', navigationTestId: 'test-nav-feedback', sectionTestId: 'section-feedback' },
    { title: 'Autocomplete, Colors & Editors', navigationTestId: 'test-nav-editors', sectionTestId: 'section-editors' },
    { title: 'API Testing Playground', navigationTestId: 'test-nav-api', sectionTestId: 'section-api' },
    { title: 'Cookies, Storage & Browser APIs', navigationTestId: 'test-nav-browser-apis', sectionTestId: 'section-browser-apis' },
    { title: 'Accessibility Practice', navigationTestId: 'test-nav-accessibility', sectionTestId: 'section-accessibility' },
    { title: 'Automation Challenges & Test Data', navigationTestId: 'test-nav-challenges', sectionTestId: 'section-challenges' }
];

export const formInputCases = [
    { testId: 'test-input-text', value: 'Morgan Reed' },
    { testId: 'test-input-email', value: 'morgan@example.test' },
    { testId: 'test-input-password', value: 'SafeDemo@123' },
    { testId: 'test-input-number', value: '42' },
    { testId: 'test-input-search', value: 'Playwright' },
    { testId: 'test-input-url', value: 'https://example.test' },
    { testId: 'test-input-tel', value: '5551234567' },
    { testId: 'test-input-maxlength', value: 'Automation' },
    { testId: 'test-input-textarea', value: 'Data-driven form input.' }
];

export const dropdownCases = [
    { testId: 'test-course-dropdown', value: 'JavaScript' },
    { testId: 'test-country-dropdown', value: 'India' }
];

export const registrationProfile = {
    firstName: 'Morgan',
    lastName: 'Reed',
    email: 'morgan.reed@example.test',
    phone: '5551234567',
    password: 'SafeDemo@123',
    experience: '3–5 Years',
    country: 'India',
    birthDate: '1998-06-15',
    address: '100 Test Avenue',
    comments: 'Created by the Playwright data-driven registration test.'
};