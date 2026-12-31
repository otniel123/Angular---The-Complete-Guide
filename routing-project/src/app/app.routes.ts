import { Routes } from '@angular/router';
import { Dashboard } from './features/dashboard/dashboard';
import { Users } from './features/users/user/users';
import { NotFound } from './shared/not-found/not-found';
import { userRoutes } from './features/users/users.routes';
import { Reports } from './features/reports/reports';

export const routes: Routes = [
    {
        path: '',
        redirectTo: 'dashboard',
        pathMatch: 'full'
    },
    {
        path: 'dashboard',
        component: Dashboard,
        title: 'Dashboard | CoreOne'
    },
    {
        path: 'users',
        component: Users,
        children: userRoutes
    },
    {
        path: 'reports',
        component: Reports,
        data: {
            title: 'Relatórios',
            description: 'Central de relatórios do CoreOne',
            permissions: ['read', 'export']
        }
    },
    {
        path: '**',
        component: NotFound
    }
];
