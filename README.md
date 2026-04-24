# SLB Frontend Training

Personal ASP.NET MVC frontend training project developed in the context of my internship work, using flows and UI patterns inspired by the SL Benfica digital ecosystem.

This repository is not an official SL Benfica repository. It is a practice and learning project used to improve frontend implementation, responsive UI, accessibility, and carousel integration.

This repo currently includes three main areas of work:

- `Mais Vantagens` page recreated from Figma into MVC/Razor
- `Renovacao Pet` flow with `Pets` and `Ofertas` pages
- `Swippers Lab`, a central page for Embla carousel experiments

## Stack

- ASP.NET MVC / Razor
- .NET 10
- Bootstrap
- Vanilla JavaScript
- CSS
- Embla Carousel

## Main Routes

- `/Home/Campanha`
- `/RenovacaoPet/Pets`
- `/RenovacaoPet/Ofertas`
- `/Home/Swippers`
- `/Home/SwippersBasic`
- `/Home/SwippersAccessibility`
- `/Home/SwippersAutoScroll`

## What This Project Demonstrates

### 1. Figma to Code

The `Campanha` page was used to practice transforming a designed page into a working MVC view with desktop and mobile layouts.

**Desktop**

![Mais Vantagens Desktop](docs/images/mais-vantagens-code-desktop.png)

**Mobile**

![Mais Vantagens Mobile](docs/images/mais-vantagens-code-mobile.png)

### 2. Renovacao Pet Flow

The `RenovacaoPet` area includes:

- `Pets` page
- `Ofertas` page
- desktop and mobile layouts
- sticky and auto-hide behavior
- mobile summary patterns
- reuse of Razor views, partials, CSS and JavaScript

**Pets - Desktop**

![Renovacao Pet - Pets Desktop](docs/images/renovacao-pet-pets-desktop.png)

**Pets - Mobile**

![Renovacao Pet - Pets Mobile](docs/images/renovacao-pet-pets-mobile.png)

**Ofertas - Desktop**

![Renovacao Pet - Ofertas Desktop](docs/images/renovacao-pet-ofertas-desktop.png)

**Ofertas - Mobile**

![Renovacao Pet - Ofertas Mobile](docs/images/renovacao-pet-ofertas-mobile.png)

**Ofertas - Mobile Detail**

![Renovacao Pet - Ofertas Mobile Detail](docs/images/renovacao-pet-ofertas-mobile-detail.png)

### 3. Swippers Lab

`Swippers Lab` is the central workspace for carousel experiments. It includes:

- a base Embla setup
- an accessibility-focused Embla demo
- auto scroll experiments
- multiple demos rendered together in a single organized page
- separate routes for isolated experiments

![Swippers Lab](docs/images/swippers-lab-overview.png)

## Project Structure

```text
Controllers/
Models/
Services/
Views/
  Home/
  Shared/
  RenovacaoPet/
wwwroot/
  css/
    pages/
      campanha.css
      renovacao-pet.css
      swippers/
  js/
    renovacao-pet.js
    site.js
    swippers/
  images/
docs/
  images/
```

## Frontend Focus Areas

This project was used to practice:

- responsive UI implementation
- Razor view composition
- reusable partials
- sticky headers and mobile summaries
- focus states and keyboard-friendly interactions
- `hover` vs `focus-visible`
- zoom and mobile behavior
- integrating third-party frontend libraries consciously

## Embla Learnings Applied Here

The `Swippers` area was used to learn:

- how to read official docs before using a sandbox
- how to separate HTML structure, CSS base, JS init, options and plugins
- how to pin compatible core/plugin versions
- how to debug `play`, `stop`, hover pause and manual navigation conflicts
- how to structure multiple carousel demos without mixing code paths

## Running Locally

From the project folder:

```bash
dotnet run
```

Then open the local URL shown by ASP.NET and navigate to the routes above.

## Notes

- The codebase has been renamed internally to `SLBFrontendTraining`.
- For the public repository, the recommended repository name is `slb-frontend-training`.
- `git` was not available in the current environment, so only the project files were prepared here (`README`, `.gitignore`, `docs/images`).
- If you want the folder name to match the repository name as well, the remaining manual step is to rename the root folder on disk.

