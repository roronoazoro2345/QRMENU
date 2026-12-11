import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'customer' },
  {
    path: 'admin',
    loadChildren: () => import('./features/admin/admin.routes').then((route) => route.adminRoutes),
  },
  {
    path: 'customer',
    loadChildren: () =>
      import('./features/customer/customer.routes').then((route) => route.customerRoutes),
  },
  {
    path: 'waiter',
    loadChildren: () =>
      import('./features/waiter/waiter.routes').then((route) => route.waiterRoutes),
  },
  {
    path: 'kitchen',
    loadChildren: () =>
      import('./features/kitchen/kitchen.routes').then((route) => route.kitchenRoutes),
  },
];
