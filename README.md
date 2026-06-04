# Student Learning Dashboard

## Overview

A responsive Student Learning Dashboard built with Next.js, TypeScript, Tailwind CSS, and Supabase. The application allows students to view course information, monitor learning progress, and track recent activities through a modern dashboard interface.

## Tech Stack

* Next.js (App Router)
* TypeScript
* Tailwind CSS
* Supabase
* Framer Motion
* Lucide React

## Architectural Choices

### Component Structure

The application is organized into reusable UI components:

* HeroCard
* CourseCard
* ActivityCard
* DashboardGrid
* Sidebar

This approach improves maintainability and allows individual components to be reused and tested independently.

### Data Layer

Supabase is used as the backend data source. Data fetching logic is separated into utility functions to keep UI components focused on presentation.

### Styling

Tailwind CSS was used for rapid development and consistent styling. The utility-first approach made it easy to create a responsive layout without writing large custom CSS files.

## Server and Client Component Split

The application primarily uses Server Components for data fetching and initial rendering.

Client Components are used only where browser-side interactivity is required, such as:

* Animations with Framer Motion
* Interactive dashboard elements
* Loading and state-based UI updates

This approach reduces client-side JavaScript while maintaining a responsive user experience.

## Challenges Faced

* Configuring and integrating Supabase with the Next.js App Router.
* Managing the separation between Server Components and Client Components.
* Handling asynchronous data loading and error states.
* Setting up Tailwind CSS and deployment configuration for Vercel.

## Running Locally

1. Clone the repository.
2. Create a `.env.local` file using the variables listed in `.env.example`.
3. Install dependencies:

```bash
npm install
```

4. Start the development server:

```bash
npm run dev
```

5. Open http://localhost:3000

## Deployment

The application is deployed on Vercel and connected to a Supabase backend.



