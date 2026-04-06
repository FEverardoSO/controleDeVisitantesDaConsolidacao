import { Routes } from '@angular/router';
import { LoginComponent } from './components/login/login.component';
import { VisitorFormComponent } from './components/visitor-form/visitor-form.component';
import { AdminDashboardComponent } from './components/admin-dashboard/admin-dashboard.component';
import { AuthGuard, AdminGuard, NonAdminGuard } from './guards/auth.guard';

export const routes: Routes = [
  { path: '', redirectTo: '/login', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { path: 'visitor-form', component: VisitorFormComponent, canActivate: [NonAdminGuard] },
  { path: 'admin', component: AdminDashboardComponent, canActivate: [AdminGuard] },
  { path: '**', redirectTo: '/login' }
];
