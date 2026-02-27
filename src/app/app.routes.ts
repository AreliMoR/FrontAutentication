import { Routes } from '@angular/router';
import {Login} from './components/login/login';
import {Dashboard} from './components/dashboard/dashboard';
import {authGuard} from './guards/auth-guard';
import {Principal} from './components/principal/principal';
import {Clientes} from './components/clientes/clientes';

export const routes: Routes = [
  //Ruta para el login (sin proteccion)
  { path: 'login', component: Login },
  //Ruta para la vista principal (inicio, sin proteccion)
  {path: 'principal', component: Principal },

  //Ruta principal del dashboard con VISTA PROTEGIDA
  {
    path: 'dashboard',
    component: Dashboard,
    canActivate: [authGuard] // <--- Aplica la guardia aqui
  },
  { path: 'clientes',
    component: Clientes,
    canActivate: [authGuard]
  },

  //Ruta por defecto: redirige al dashboard (la guardia redirigira al login si es necesario
  {path: '', redirectTo: 'dashboard', pathMatch: 'full'},
];
