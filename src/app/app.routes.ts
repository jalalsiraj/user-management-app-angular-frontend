import { Routes } from '@angular/router';
import { Home } from './components/home/home';
import { authGuard } from './guards/auth-guard';
import { noAuthGuard } from './guards/no-auth-guard';

export const routes: Routes = [
    { path: '', redirectTo: '/home', pathMatch: 'full' },
    { path: 'home', component: Home },
    {
        path: 'auth', children: [
            { path: 'register', loadComponent: () => import('../app/components/auth1/register/register').then((m) => m.Register) },
            { path: 'login', canActivate: [noAuthGuard], loadComponent: () => import('../app/components/auth1/login/login').then((m) => m.Login) }
        ]
    },
    { path: 'dashboard/:id', canActivate: [authGuard], loadComponent: () => import('../app/components/dashboard/dashboard').then((m) => m.Dashboard) },
    { path: '**', redirectTo: 'home' },
    { path: 'auth', redirectTo: 'home' }
];
