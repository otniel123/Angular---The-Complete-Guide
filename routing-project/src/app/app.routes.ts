import { Routes } from '@angular/router';
import { Dashboard } from './features/dashboard/dashboard';
import { Users } from './features/users/user/users';
import { NotFound } from './shared/not-found/not-found';
import { userRoutes } from './features/users/users.routes';

export const routes: Routes = [
    {
        path: '',
        redirectTo: 'dashboard',
        pathMatch: 'full'
    },
    {
        path: 'dashboard',
        component: Dashboard
    },
    {
        path: 'users',
        component: Users,
        children: userRoutes
    },
    {
        path: '**',
        component: NotFound
    }
];
