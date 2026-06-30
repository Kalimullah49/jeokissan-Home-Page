# JeoKissan Home Page

JeoKissan is a React + Vite web application designed to digitize the agricultural supply chain in Pakistan. The current project focuses on a polished user experience for farmers, retailers, warehouses, transporters, and admins, with a landing page, authentication flow, and an admin-facing mandi rate management interface.

## Overview

This repository contains the frontend for a digital agriculture ecosystem. It provides:
- a modern landing page that explains the platform's value proposition
- login and registration screens for different user roles
- a mandi rate page for viewing and updating commodity pricing by city
- a simple authentication context for managing user state in the browser

## Features

### Public-facing experience
- Hero section with animated supply chain illustration
- Stakeholder-focused sections for how the platform works
- Benefits and value proposition sections
- Clear calls to action for joining the platform

### Authentication
- Login form with email/password validation
- Registration form for new users
- Basic auth state management using React context and local storage

### Mandi rates
- City-based commodity rate browsing
- Search functionality for commodities
- Admin action panel for manual or auto-updating prices
- Display of pricing data by city and commodity

## Tech Stack

- React 19
- Vite 8
- React Router DOM 7
- Tailwind CSS 4
- Axios
- React Icons
- ESLint

## Project Structure

```text
src/
  App.jsx              # Route definitions
  Login.jsx            # Login screen
  Registration.jsx    # Registration screen
  main.jsx             # Application entry point
  Auth/
    Context.jsx        # Auth context and persisted user state
  components/          # Reusable UI components
  lib/
    api.js             # Axios instance and auth header setup
  pages/
    LandingPage.jsx    # Main marketing/home page
    MandiRatePage.jsx  # Mandi rate management page
```

## Prerequisites

Make sure you have the following installed:
- Node.js 18 or newer
- npm 9 or newer

## Installation

Clone the repository and install dependencies:

```bash
git clone <repo-url>
cd jeokissan-home-page
npm install
```

## Run the Development Server

```bash
npm run dev
```

Then open the local Vite URL shown in the terminal, usually:

```text
http://localhost:5173
```

## Build for Production

```bash
npm run build
```

## Lint the Project

```bash
npm run lint
```

## Architecture Notes

- The app uses a component-based React structure with route-based page composition.
- Authentication state is stored in a context provider and persisted to local storage.
- API requests are routed through a central Axios instance in [src/lib/api.js](src/lib/api.js).
- The landing page is implemented as a highly visual marketing experience, while the mandi rate page acts as a more data-oriented admin tool.

## Current Implementation Notes

- Login is wired to a backend endpoint at `/api/auth/login` and expects a token and user role in the response.
- Registration currently uses a frontend-only flow with a success alert and redirect to the login page.
- The mandi rate page currently uses embedded sample data for demonstration and testing purposes.

## Contributing

If you want to contribute, please:
1. create a feature branch
2. make your changes
3. test locally
4. open a pull request with a clear summary
