import { Routes } from '@angular/router';
import { LayoutComponent } from './components/layout/layout/layout';
import { DashboardComponent } from './components/features/dashboard/dashboard';
// import { VolunteersComponent } from './components/features/volunteers/volunteers'; // This import is no longer needed if lazy loading

export const routes: Routes = [
    {
        path: 'login',
        loadComponent: () => import('./components/auth/login/login').then(m => m.LoginComponent)
    },
    {
        path: 'register',
        loadComponent: () => import('./components/auth/register-selection/register-selection').then(m => m.RegisterSelectionComponent)
    },
    {
        path: 'register/volunteer',
        loadComponent: () => import('./components/auth/register-volunteer/register-volunteer').then(m => m.RegisterVolunteerComponent)
    },
    {
        path: 'register/organization',
        loadComponent: () => import('./components/auth/register-organization/register-organization').then(m => m.RegisterOrganizationComponent)
    },
    {
        path: '',
        component: LayoutComponent,
        children: [
            { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
            { path: 'dashboard', component: DashboardComponent },
            {
                path: 'voluntarios',
                loadComponent: () => import('./components/features/volunteers/volunteers').then(m => m.VolunteersComponent)
            },
            {
                path: 'organizacion',
                loadComponent: () => import('./components/features/organizations/organizations').then(m => m.OrganizationsComponent)
            },
            {
                path: 'mis-voluntariados',
                loadComponent: () => import('./components/features/org-opportunities/org-opportunities').then(m => m.OrgOpportunitiesComponent)
            },
            {
                path: 'matches',
                loadComponent: () => import('./components/features/matches/matches').then(m => m.MatchesComponent)
            },
            {
                path: 'oportunidades',
                loadComponent: () => import('./components/features/opportunities/opportunities').then(m => m.OpportunitiesComponent)
            },
        ]
    }
];
