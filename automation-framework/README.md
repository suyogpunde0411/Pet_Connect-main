# PetConnect Selenium Automation Framework

This module tests the existing MERN application. It does not generate or modify the app.

## Stack

- Java 17
- Selenium WebDriver
- TestNG
- Maven
- Rest Assured
- MongoDB Java Driver
- Extent Reports
- Page Object Model

## Implemented Modules

1. Core framework: `BaseTest`, `DriverFactory`, config reader, waits, screenshots, TestNG listener, Extent Reports.
2. API module: registers a user through `/api/user/signup`.
3. UI page objects: login, navbar, buy pets, pet details.
4. Data module: TestNG `DataProvider` with unique user data.
5. Verification module: MongoDB verification against the `petorders` collection.
6. E2E test: register user by API, login by UI, search/filter pet, view pet, book pet, capture order id, verify in MongoDB, logout.

## Current App Mapping

The app does not currently have separate cart, checkout, or order pages. The existing checkout-like action is `Book Pet`, which updates the `PetOrder` document with:

- `soldBool=true`
- `buyer=<registered user id>`

The captured order id is the booked `PetOrder` document id from `/pet-details/{id}`.

## Run

Start the MERN app first:

- Backend: `http://localhost:7001`
- Frontend: `http://localhost:5173`

Then run:

```bash
mvn test
```

Cross-browser examples:

```bash
mvn test -Dbrowser=chrome
mvn test -Dbrowser=firefox
mvn test -Dbrowser=edge
mvn test -Dbrowser=chrome -Dheadless=true
```

Reports are generated under `reports/`. Failure screenshots are generated under `screenshots/`.
