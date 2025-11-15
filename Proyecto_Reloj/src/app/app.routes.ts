import { Routes } from '@angular/router';
import { Dashboard } from './components/dashboard';
import { Login } from './components/login';
import { Register } from './components/register';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', component: Login },
  { path: 'register', component: Register },
  { path: 'dashboard', component: Dashboard },
];
 
