import { Routes } from '@angular/router';
import { Dashboard } from './components/dashboard';
import { Login } from './components/login';
import { Register } from './components/register';
import { About } from './components/about';
import { Privacy } from './components/privacy';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', component: Login },
  { path: 'register', component: Register },
  { path: 'dashboard', component: Dashboard },
  { path: 'about', component: About },
  { path: 'privacy', component: Privacy },
];
 
