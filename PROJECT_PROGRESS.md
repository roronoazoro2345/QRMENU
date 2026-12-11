# Project Progress and Decisions

This file records completed project changes, the approach behind them, and
important decisions. Keep it current as features are added: document what
changed, why it changed, the affected files and dependencies, and how the
change was checked. Mark work as planned until it is actually implemented.

## Project goal

Build a restaurant ordering application where customers order from their table
and customers, waiters, kitchen staff, and administrators can follow order
updates in real time.

Planned stack:

- Frontend: Angular
- Backend: C# / .NET
- Database: SQL Server
- Real-time communication: SignalR

The frontend foundation and customer, admin, kitchen, and waiter panels are in
place. The backend and database have not been implemented yet.

## Change log

### 2026-12-11 — Angular frontend foundation

**Approach and decisions**

- Initialized the Angular workspace directly in the project root rather than
  creating a nested application directory.
- Used standalone Angular APIs, routing, and SCSS as the starting conventions.
- Kept Angular CLI's generated test setup and did not add end-to-end testing
  tools before they are needed.
- Added Angular Material as the UI component library to provide a consistent
  base for the later role interfaces. Selected the Azure Blue Material 3 theme
  and enabled typography and animations.
- Added the official `@microsoft/signalr` client now because real-time order
  updates are a core requirement. It is installed but not connected to a
  backend yet.
- Organized the app by shared application concerns and role-specific features.
  The feature route files are intentionally empty scaffolds; screens and their
  routes will be added incrementally.
- Left the C# API and SQL Server out of this workspace so frontend work can
  proceed first, as requested.
- Replaced the Angular sample screen with a small setup placeholder rather
  than designing one of the four interfaces before its step.

**Files and structure added or changed**

- Angular workspace files and configuration: `angular.json`, TypeScript
  configuration, `package.json`, and `package-lock.json`.
- `src/app/app.routes.ts`: lazy-loaded entry points for `/admin`, `/customer`,
  `/waiter`, and `/kitchen`.
- `src/app/features/{admin,customer,waiter,kitchen}/*.routes.ts`: empty route
  arrays ready for each role's pages.
- `src/app/core/README.md`: guidance for app-wide services, API clients,
  authentication, and interceptors.
- `src/app/shared/README.md`: guidance for reusable UI and domain-independent
  utilities.
- `src/app/layout/README.md`: guidance for shared shells and navigation.
- `src/app/app.html` and `src/app/app.scss`: minimal workspace-ready
  placeholder in place of the generated Angular demo.
- `src/index.html`: application title set to “QR Menu”.
- `src/app/app.spec.ts`: adjusted the title assertion for the placeholder.
- `README.md`: setup commands, frontend structure, and scope notes.

**Dependencies**

- Angular CLI: `21.2.33`
- Angular core: `21.2.27`
- Angular Material: `21.2.14` (with Angular CDK)
- SignalR client: `@microsoft/signalr 11.0.0`
- Angular CLI also configured the project's standard Angular runtime and
  development/test dependencies.

**Validation and dependency notes**

- `npm run build` completed successfully.
- `npm test -- --watch=false` passed (2 tests).
- `npm audit --omit=dev` reported no production dependency vulnerabilities.
- The full `npm audit` reported 15 advisories in development/tooling
  dependencies (14 moderate, 1 high). `npm audit fix` did not resolve them
  without a major Angular tooling upgrade, so the Angular 21 toolchain was
  retained rather than introducing an unrequested framework upgrade.

### 2026-12-11 — Customer menu panel

**Approach and decisions**

- Implemented the first role interface as a customer menu available at
  `/customer`; visiting `/` now redirects to that panel.
- Added five menu categories (Starters, Main course, Breads & Rice, Desserts,
  and Beverages) with ten sample dishes each. Every dish has a name, INR price,
  short description, and food photo.
- Added category filters and live search so customers can narrow the menu.
- Added a client-side cart with quantity controls and a running subtotal.
  Cart state is in memory only; placing an order, persisting a cart, and
  connecting to an API are deferred until those workflows and the backend are
  designed.
- Used a desktop menu grid with a persistent order summary and a compact
  single-column mobile menu with a fixed cart bar and expandable summary.
- Used Unsplash-hosted image URLs to avoid adding image packages or committing
  a large set of sample assets. The photos therefore require an internet
  connection.
- Increased Angular's per-component stylesheet warning/error budgets from
  4/8 kB to 14/16 kB because the responsive customer panel stylesheet compiles
  to about 12.7 kB. No dependencies were added for this feature.

**Files and structure added or changed**

- `src/app/features/customer/customer-menu.ts`: sample menu data, filtering,
  and cart state.
- `src/app/features/customer/customer-menu.html` and
  `src/app/features/customer/customer-menu.scss`: customer panel and responsive
  presentation.
- `src/app/features/customer/customer-menu.spec.ts`: category-count and cart
  behavior tests.
- `src/app/features/customer/customer.routes.ts`: customer menu route.
- `src/app/app.routes.ts`, `src/app/app.html`, and `src/app/app.scss`: default
  redirect and application outlet.
- `src/app/app.spec.ts`: updated root component test.
- `angular.json`: adjusted the component stylesheet budgets.

**Validation and limitations**

- `npm run build` completed successfully.
- `npm test -- --watch=false` passed (4 tests across 2 files).
- The menu data and prices are sample content, not a restaurant-approved
  catalogue. Table 08 is a visual placeholder; table selection, dietary
  information, checkout, and order submission are not connected yet.

### 2026-12-11 — Category-first customer menu

**Approach and decisions**

- Removed the welcome banner so the category controls are the first content
  below the header.
- Removed the “All menu” option. The customer now sees no dishes until they
  select one of the five categories; selecting a different category replaces
  the displayed dishes.
- Kept search scoped to the selected category and disabled it until a category
  is chosen. Switching categories clears the previous search.

**Files changed**

- `src/app/features/customer/customer-menu.ts`: start without a selected
  category and return no items until one is selected.
- `src/app/features/customer/customer-menu.html`: removed the welcome and
  “All menu” controls; added the category-selection prompt.
- `src/app/features/customer/customer-menu.scss`: removed welcome-banner styles
  and styled the category-first state.
- `src/app/features/customer/customer-menu.spec.ts`: verifies no dishes appear
  before choosing a category.

**Validation**

- `npm run build` completed successfully.
- `npm test -- --watch=false` passed (4 tests across 2 files).
- Prettier check passed for the changed customer menu files.

### 2026-12-11 — Full-width category row

**Approach and decisions**

- Changed desktop categories from compact filter chips to five equal-width
  buttons spanning the menu content width. On smaller screens they remain in a
  single horizontally scrollable row.
- Expanded the menu area to the available viewport width and placed the dish
  list immediately after the category row, using responsive multi-column cards.
- Moved the desktop order summary below the menu instead of beside it, so it
  no longer narrows the category row or dish list. The mobile cart drawer stays
  available from its fixed cart bar.

**Files changed**

- `src/app/features/customer/customer-menu.html`: moved search alongside the
  selected category heading and placed the order summary after the menu.
- `src/app/features/customer/customer-menu.scss`: full-width category buttons,
  responsive horizontal category row, and full-width dish grid.
- `src/app/features/customer/customer-menu.spec.ts`: verifies the five
  category buttons and that selecting Starters renders its dishes below.

**Validation**

- `npm run build` completed successfully.
- `npm test -- --watch=false` passed (5 tests across 2 files).
- Prettier check passed for the changed customer menu files.

### 2026-12-11 — Admin table dashboard

**Approach and decisions**

- Implemented the admin view at `/admin` as a table-operations dashboard.
- Used 12 sample tables: five occupied with orders and seven free. Table cards
  show status, order number, elapsed time, kitchen status, item names,
  quantities, and totals.
- Added summary counts and All / Occupied / Free filters. Selecting a table
  updates the order detail panel with guest count and every ordered item.
- Kept this as clearly labeled in-memory sample data. It does not reflect
  customer cart contents and will need an API and SignalR integration before
  it can show live restaurant activity.
- Added no dependencies; reused Angular signals, routing, and the existing
  currency pipe.

**Files and structure added or changed**

- `src/app/features/admin/admin-dashboard.ts`: summary calculations, filters,
  and selection state.
- `src/app/core/data/demo-restaurant.ts`: shared sample table and order
  records (initially defined in the admin feature).
- `src/app/core/services/restaurant-orders.service.ts`: shared in-memory
  restaurant order state and serving transition.
- `src/app/features/admin/admin-dashboard.html` and
  `src/app/features/admin/admin-dashboard.scss`: responsive dashboard layout,
  table cards, status summaries, and selected-order details.
- `src/app/features/admin/admin-dashboard.spec.ts`: tests for table summaries,
  filters, and order selection.
- `src/app/features/admin/admin.routes.ts`: routes `/admin` to the dashboard.
- `README.md`: lists the available customer and admin panels and clarifies
  their current demo-data scope.

**Validation**

- `npm run build` completed successfully.
- `npm test -- --watch=false` passed (7 tests across 3 files).
- Prettier check passed for the new admin files.

### 2026-12-11 — Kitchen order board

**Approach and decisions**

- Implemented the kitchen view at `/kitchen` with active orders displayed as
  tickets labeled by table and order number.
- Each ticket lists all ordered dishes and quantities, plus elapsed time,
  guest count, and kitchen status. Added filters for New, Preparing, and Ready.
- Shared the existing sample table/order data with the admin dashboard through
  `src/app/core/data/demo-restaurant.ts` instead of maintaining a second,
  inconsistent demo list. Served orders are omitted from the kitchen queue.
- Kept the board read-only and clearly labeled as sample data. Status changes
  and live customer order updates are deferred until the API and SignalR flow
  are implemented.
- Added no dependencies.

**Files and structure added or changed**

- `src/app/features/kitchen/kitchen-dashboard.ts`,
  `kitchen-dashboard.html`, and `kitchen-dashboard.scss`: responsive,
  table-labeled kitchen tickets and status filters.
- `src/app/features/kitchen/kitchen-dashboard.spec.ts`: verifies active
  orders, item availability, and status filtering.
- `src/app/features/kitchen/kitchen.routes.ts`: routes `/kitchen` to the board.
- `src/app/core/data/demo-restaurant.ts`: shared order/table sample data and
  types used by the admin and kitchen panels.
- `src/app/features/admin/admin-dashboard.ts` and its spec: updated to use the
  shared data.
- `src/app/core/README.md` and `README.md`: documents shared sample data and
  the available kitchen panel.

**Validation**

- `npm run build` completed successfully.
- `npm test -- --watch=false` passed (9 tests across 4 files).
- Prettier check passed for the kitchen and shared-data files.

### 2026-12-11 — Waiter service panel

**Approach and decisions**

- Implemented the waiter view at `/waiter` with table-wise order tickets,
  ordered items and quantities, guest count, elapsed time, and kitchen status.
- Added status filters and a **Mark as served** action shown only for Ready
  orders. Serving an order updates the shared in-memory order state and gives
  the waiter a confirmation.
- Added `RestaurantOrdersService` to share sample order state across the
  admin, kitchen, and waiter panels. A served order updates the admin status
  and disappears from the kitchen's active queue.
- Kept customer checkout and backend integration deferred. The waiter sees the
  shared demo orders, not real customer cart submissions; state is not saved
  after a reload and is not synchronized between devices.
- Added no dependencies.

**Files and structure added or changed**

- `src/app/features/waiter/waiter-dashboard.ts`,
  `waiter-dashboard.html`, and `waiter-dashboard.scss`: responsive order
  overview, status filters, and ready-to-serve action.
- `src/app/features/waiter/waiter-dashboard.spec.ts`: tests ready-order
  serving and rejects serving an order that is not ready.
- `src/app/features/waiter/waiter.routes.ts`: routes `/waiter` to the panel.
- `src/app/core/services/restaurant-orders.service.ts`: shared in-memory order
  state and serving transition validation.
- `src/app/features/admin/admin-dashboard.ts` and `.html`: consume shared
  order state.
- `src/app/features/kitchen/kitchen-dashboard.ts`, `.html`, and
  `.spec.ts`: consume shared state and verify served orders leave the active
  queue.
- `src/app/core/README.md`, `README.md`, and this progress log: document the
  new panel and sample-state limitations.

**Validation**

- `npm run build` completed successfully.
- `npm test -- --watch=false` passed (12 tests across 5 files).
- Prettier check passed for the waiter, shared-state, and affected dashboard
  files.

## Future entry format

For each follow-up change, add a dated subsection under **Change log** with:

1. The feature or fix delivered and its user-facing behavior.
2. The implementation approach and decisions, including relevant trade-offs.
3. Files and dependencies added, changed, or removed.
4. Checks run and their outcomes.
5. Any remaining limitation or deliberately deferred work.
