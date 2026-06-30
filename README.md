# Counter (papernest Angular test)

A small Angular 20 app: a counter you drive up or down from two separate routes,
with a couple of rules layered on top (background colour at the extremes, a step
that doubles every 30 clicks) and a reset page gated behind an "over 18"
date check.

## Running it

```bash
npm install
npm start            # ng serve, http://localhost:4200
npm test             # unit tests (Jest)
npm run e2e          # end-to-end tests (Playwright)
npm run build        # production build
```

Playwright needs its browser once: `npx playwright install chromium`.

You land on `/up` by default.

## How I approached the problem

Before starting to write any code, I did what I usually do before developing user stories.
First I made a sketch of the application's architecture and thought about how the structure
of the features would be organized.

Based on the problem, at first, I imagined that this architecture sketch would have a
centralizing service (the core), the pages, which would correspond to the routes, and each
page would contain its corresponding action. I also started to imagine which elements could be
wrapped into reusable components, a property that is one of Angular's principles.

With that, I decided that the action buttons and the pages could be similar and reproduced as
reusable components (action-button, page).

Since it was necessary to persist the counter, and since there would be no connection to a
database through a backend, I planned to use the browser's local storage to keep a key-value
object with the data.

According to the quality standards I'm used to, each feature should have its unit tests and the
application's interface should have its integrity verified by end-to-end tests.

## Tech choices and the reasoning

**Angular 20, standalone, no NgModules.** This is the current default and it's where
the framework is heading. Components declare their own `imports`, routing is a plain
array, and the app boots from `bootstrapApplication` in `main.ts`.

**Signals over RxJS for state.** The counter was supposed to be shared, synchronous, read-everywhere
state, and I made a deliberate choice of using signals instead of RxJS to build them in order to comply with newer Angular standards. They're reactive just like observables, but without subscriptions to manage or unsubscribe from, and the templates read the value directly.

**Birthdate form** The form is deliberately over-engineered and has an observable just to show that I'm able to use RxJS. It could be stored, transmitted and validated using a simple variable but I mentioned in the second interview that I was used to working with observables and wanted to show that I didn't forget it

**Lazy-loaded routes.** Pages are lazy-loaded with `loadComponent`. For three tiny
pages the win is small, but it's the pattern I'd use on a real app.

**Jest + Spectator for tests** No particular reason for using Jest instead of the usual Karma. It's just the unit testing tool I'm more used to working with. I also used Spectator (`@ngneat/spectator/jest`) to cut the `TestBed` boilerplate.

**Playwright for end-to-end tests.** Again, no particular reason for using Playwright specifically. Playwright is the e2e tool I currently use, but I'm also experienced with Cypress.

## Code map (AI generated)

- Counter starting at 0, shown in the main component: the shell in `app.ts` / `app.html`,
  outside the router outlet so it stays visible on every page.
- `/up` and `/down` routes with the Angular router, default landing on `/up`.
- A button on each page that adds or subtracts X (the reusable `app-action-button`).
- Background `#e74c3c` at 10, `#27ae60` at -10: a `computed` signal on the shell host.
- X doubles every 30 actions: `registerAction` in the `Counter` service.
- `/reset` with a date input and validate button that resets when the person is over 18.
- Navigation links between the pages, in the header.
- Counter survives a refresh: `localStorage`.
- No console errors: verified by running the app and exercising every rule.

37 unit tests and 5 Playwright e2e tests pass, and the production build is clean.

## Architecture

![Diagram of the app's files and how they relate: the bootstrap files, the app shell, the lazy-loaded Up/Down/Reset pages, the shared Counter service, the reusable action-button and page components, the over-18 validator, and localStorage persistence.](docs/architecture.svg)

## Project layout

```
src/app/
  app.ts / app.html / app.scss   the shell: counter, step, nav, background colour
  app.routes.ts                  routes, default and wildcard both go to /up
  core/
    counter.ts                   the one source of truth: value, step, actions, persistence
  helpers/
    over-18.validator.ts         standalone, unit-tested age check
  components/
    action-button/               reusable app-action-button (content projection, OnPush)
    page/                        reusable app-page layout (required heading input)
  pages/
    up/   down/                  use app-page + app-action-button, calling the service
    reset/
      reset.ts                   reactive form + valueChanges subscription
e2e/
  counter.spec.ts                Playwright end-to-end user journeys
```

## How I used AI on this

I used an AI assistant the way I'd use a pair-programming buddy. Concretely, it helped me:

- AI helped me with newer Angular standards: the file naming without the `.component` suffix, `loadComponent`, the standalone setup rather than habits from older versions, for instance. In the current project I deal with at work the codebase does not use standalone components and I decided to experiment with them in this challenge.
- Code boilerplate: setting up the project and installing Jest, Spectator, Playwright and Prettier.
- I wrote myself some basic unit tests and used AI to write more tests to add coverage and tackle more use cases. Roughly 2/3 of the unit tests were written by AI.
- Lazy-loading was a requirement I thought of but the `app.routes.ts` was a file written by AI.
- A first css version was written by me to sketch the pages but 80% of the final css styling was AI-generated. UI requirements were defined by me.
- General debugging: I actively used AI to tackle bugs and unwanted side-effects I caused whilst writing the functions. The registerAction(), for instance, was a function I had some trouble writing myself and used AI to untangle my errors.
