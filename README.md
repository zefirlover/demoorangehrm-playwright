# demoorangehrm-playwright

This is a project for web automation testing for the [OrangeHRM demo](https://opensource-demo.orangehrmlive.com) website, built using **Typescript**, **Playwright** and **Allure 3**.

There are 18 tests, and each of them runs in **Chromium**, **Firefox** and **WebKit**:

| Spec | What is tested |
| --- | --- |
| `login.spec.ts` | login, logout, invalid credentials, required fields |
| `admin.spec.ts` | adding a user, changing the user's status, deleting the user |
| `myInfo.spec.ts` | uploading, downloading and deleting an attachment |
| `dashboard.spec.ts` | two pie charts: visibility, legend labels, labels that should not be there, sum of percentages |
| `recruitment.spec.ts` | searching for a vacancy by job title, status, name and hiring manager, deleting the vacancy |

## Installing

These instructions will help you download the project onto your local machine.

1. Download and install a **Node.js** environment from this [site](https://nodejs.org/en/) (version 22.18.0 or higher). The project was tested on the version from the `.nvmrc` file, so if you use **nvm**, you can run `nvm install` in the project folder instead.

2. Download the repository to your local machine:

```
git clone https://github.com/zefirlover/demoorangehrm-playwright.git
```

3. Open the project folder in **Visual Studio Code** (or any other code editor capable of working with **Typescript**) and open the terminal there.

4. Install the dependencies and the browsers:

```
npm ci
npx playwright install
```

> [!NOTE]
> On **Linux** the browsers may also need system libraries. To install them too, run `npx playwright install --with-deps`.

5. Create a file named `.env` in the project folder by copying `.env.example`:

```
cp .env.example .env
```

6. Fill in the username and password in `.env`. The demo website shows them on its [login page](https://opensource-demo.orangehrmlive.com).

```
STANDARD_USERNAME=
STANDARD_PASSWORD=
```

> [!NOTE]
> The `.env` file is ignored by git, so the credentials are not uploaded to the repository.

## How to start your tests

- To run all tests in headless mode:
```
npm test
```
- To run them in headed mode:
```
npm run test:headed
```
- To run in UI mode:
```
npm run test:ui
```
- To run a specific spec:
```
npx playwright test login.spec.ts
```
- To run tests in one browser only (`chromium`, `firefox` or `webkit`):
```
npx playwright test --project=chromium
```

### Allure report

Every test run saves its results to the `allure-results` folder.

- To generate a report:
```
npm run allure:generate
```
- To open it in the browser:
```
npm run allure:open
```

> [!NOTE]
> Only `npm test` deletes the old results before the run. After the other commands, the report also includes results from the previous runs.

## Project structure

```
fixtures/
  fixtures.ts        creates page objects, components and the helper for the tests
tests/
  pages/
    page.ts          base page: Playwright actions and shared locators
    *.page.ts        one class for each page
  components/        parts shared between pages: header, side panel, attachments
  helpers/
    helper.ts        flows with several steps, like login or creating a user
  fixed-data/        the file for the attachment tests
  specs/             the tests
playwright.config.ts browsers, timeouts and reporters
```

## Approach

- **Double Page-Object-Model** (Double POM). The `page.ts` file contains functions that include **Playwright** action methods, and all pages and components use these functions. So, if the tests need to be migrated to another framework, most of the changes would be in this one file. The specs, the fixtures and the config would still need some updates.
- **Checks are only in the specs.** Pages and components find elements, act on them and wait for them, but they do not contain `expect`.
- **Tests do not depend on each other.** Tests that need a user, an attachment or a vacancy create their own with a unique name and delete it afterwards.
- **Expected data is not hardcoded** where it can change. For example, chart labels are compared with the data from the website's API, and job titles are read from the page.

## Assumptions and limitations

- The account from `.env` must be an admin linked to an employee, because the tests use this employee's name for new users and vacancies.
- The demo website is shared, so someone can change the first, middle or last name of the account's employee in the middle of a test, and the test can fail because of that. Ideally, there should be a dedicated user that is used only for autotests, but in our case re-running the tests will do.
- The website must be in English, because some elements are found by their text. Ideally, need to ask developer to add better locator where needed.
- If a run is stopped halfway, or a test fails while it is still creating something, the test data can stay on the website.
- The dashboard tests do not check the "Other" label, which a chart may show when there are too many groups.

## Suggestions for improvement

- Run the tests in **GitHub Actions** and publish the Allure report there.
- Retry failed tests locally too. Now they are retried only when the `CI` environment variable is set.
- Save a Playwright trace for every failed test, to make random failures easier to investigate.
- Create and delete test data through the API, to make the tests faster.

## Built with

- [Typescript](https://www.typescriptlang.org/) - a strongly typed programming language built on [Javascript](https://developer.mozilla.org/en-US/docs/Web/JavaScript) and used for this project
- [Playwright](https://playwright.dev/) - a cross-browser, cross-platform and cross-language framework that can be used for Web, API and mobile (to some degree) automation testing
- [Allure 3](https://allurereport.org/) - a reporter that is used to create and show reports for the test runs
- [Faker](https://fakerjs.dev/) - a library that generates random test data, like usernames and passwords
