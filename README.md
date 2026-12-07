# KeenKeeper — Friendship Tracker

Keep meaningful friendships from slipping through the cracks. KeenKeeper helps you remember when to reach out, record check-ins, and see how you stay connected over time.

[Live Demo](https://keenkeeper-friendship-tracker.vercel.app/) · [GitHub Repository](https://github.com/Nazimulislam2875/keenkeeper-friendship-tracker)

## Overview

Busy schedules can make it difficult to stay in touch with the people who matter. KeenKeeper is a lightweight friendship tracker for keeping friend profiles, relationship goals, and recent interactions together in one place. It is a frontend application that uses sample profile data and browser localStorage for interaction history.

## Features

- **Friend dashboard:** Browse friend profiles and see summary counts for total friends, friends on track, friends needing attention, and interactions this month.
- **Friendship details:** Review each friend’s contact status, tags, bio, relationship goal, and next suggested check-in date.
- **Quick Check-In:** Record a Call, Text, or Video interaction from a friend’s details page and receive a confirmation toast.
- **Persistent interaction history:** Keep check-ins in the browser using localStorage, including after a page reload.
- **Timeline:** View interaction dates and titles, with filters for all interactions or a specific type.
- **Friendship Analytics:** See Call, Text, and Video totals in a Recharts pie chart.
- **Responsive navigation and layout:** Use Home, Friend Details, Timeline, Stats, and the not-found page across desktop, tablet, and mobile screen sizes.

## Technology Stack

- JavaScript, React, and React DOM
- Vite for development and production builds
- React Router DOM for client-side routing
- Tailwind CSS with the Vite plugin, plus project CSS for page and shared styles
- Recharts for the Friendship Analytics chart
- Browser localStorage for interaction history

## Getting Started

### Prerequisites

Install Node.js and npm.

### Install and run locally

```bash
git clone https://github.com/Nazimulislam2875/keenkeeper-friendship-tracker.git
cd keenkeeper-friendship-tracker
npm install
npm run dev
```

Vite prints the local development URL in the terminal after the server starts.

### Production build

```bash
npm run build
```

The production files are generated in `dist/`.

## Routes

| Route | Page |
| --- | --- |
| `/` | Home dashboard |
| `/friends/:id` | Friend details |
| `/timeline` | Interaction timeline |
| `/stats` | Friendship analytics |
| Any unmatched route | Not Found page |

## Project Structure

```text
assets/                 Logos and interaction icons
src/
  components/           Shared layout, navigation, cards, and footer
  context/              Shared interaction state
  data/                 Friend profile JSON
  pages/                Home, Friend Details, Timeline, Stats, and 404 pages
  utils/                Interaction storage and analytics helpers
  styles.css            Global design tokens and shared styles
ui/                     Supplied design files and visual references
index.html              Vite application entry HTML
vite.config.js          Vite, React, and Tailwind configuration
vercel.json             SPA rewrite for direct route access on Vercel
```

## Interaction Data

Friend profiles are stored in `src/data/friends.json`. Check-ins are shared across the application and persisted in the current browser’s localStorage. Interaction history is local to that browser; this project does not use a backend or cloud database.
