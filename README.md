# QR Menu

Angular frontend for a restaurant ordering system. The application uses
standalone components, lazy-loaded feature routes, SCSS, Angular Material, and
SignalR for future real-time order updates.

## Getting started

```bash
npm install
npm start
```

The development server runs at `http://localhost:4200/`.

## Frontend structure

```text
src/
  app/
    core/                 # App-wide services, API, auth, interceptors
    features/
      admin/              # Admin pages and routes
      customer/           # Customer menu, cart, and order tracking
      kitchen/            # Kitchen order queue
      waiter/             # Waiter order management
    layout/               # Reusable application shells/navigation
    shared/               # Reusable UI, pipes, directives, utilities
    app.routes.ts         # Lazy-loaded role entry points
  styles.scss             # Global styles and Material theme
public/                   # Static assets
```

## Current panels

- `/customer`: sample menu with category browsing, search, and an in-memory cart.
- `/admin`: sample floor dashboard with free/occupied tables and order details.
- `/kitchen`: sample active kitchen tickets grouped by table and order status.
- `/waiter`: table-wise orders with kitchen status and a ready-to-serve action.

All current panels use frontend sample data. Admin, kitchen, and waiter share
in-memory order status within the browser session, but customer checkout and
live orders are not connected. The .NET API and SQL Server are intentionally
not part of this frontend workspace yet.

## Commands

```bash
npm start       # Start the dev server
npm run build   # Create a production build
npm test        # Run unit tests
```
