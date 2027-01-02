import { Routes } from '@angular/router';
import { Dashboard } from './features/dashboard/dashboard';
import { Users } from './features/users/user/users';
import { NotFound } from './shared/not-found/not-found';
import { userRoutes } from './features/users/users.routes';
import { Reports } from './features/reports/reports';
import { authGuardChild, authGuardGuard, hasRole } from './sec/auth-guard';
import { UserDetails } from './features/users/user-details/user-details';

export const routes: Routes = [
    {
        path: '',
        redirectTo: 'dashboard',
        pathMatch: 'full'
    },
    {
        path: 'dashboard',
        component: Dashboard,
        title: 'Dashboard | CoreOne',
        canActivate: [authGuardGuard]
    },
    {
        path: 'users',
        component: Users,
        children: userRoutes,
        canActivate: [authGuardGuard],
        canActivateChild: [authGuardChild]
    },
    {
        path: 'reports',
        component: Reports,
        data: {
            title: 'Relatórios',
            description: 'Central de relatórios do CoreOne',
            permissions: ['read', 'export']
        },
        canActivate: [authGuardGuard]
    },
    {
        path: 'admin',
        component: Dashboard,
        canMatch: [hasRole]
    },
    {
        path: 'admin',
        component: UserDetails
    },
    {
        path: '**',
        component: NotFound
    }
];
