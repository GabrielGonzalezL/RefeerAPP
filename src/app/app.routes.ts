import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full',
  },
  {
    path: 'login',
    loadComponent: () => import('./pages/login/login.component').then(m => m.LoginComponent),
  },
  {
    path: 'menu-refer', 
    loadComponent: () => import('./pages/menu-refer/menu-refer.page').then(m => m.MenuReferPage),
  },
  {
    path: 'cargar-torpedo',
    loadComponent: () => import('./pages/cargar-torpedo/cargar-torpedo.component').then(m => m.CargarTorpedoComponent),
  },
  {
    path: 'control-abordo',
    loadComponent: () => import('./pages/control-abordo/menu-naves/menu-naves.component').then(m => m.MenuNavesComponent),
  },
  {
    path: 'menu-bays/:codNave',
    loadComponent: () => import('./pages/control-abordo/menu-bays/menu-bays.component').then(m => m.MenuBaysComponent)
  },
  {
    path: 'menu-bays/:codNave/:filtro',
    loadComponent: () => import('./pages//control-abordo/menu-bays/menu-bays.component').then(m => m.MenuBaysComponent)
  },
  {
    path: 'menu-contenedores/:codNave/:bay',
    loadComponent: () => import('./pages/control-abordo/menu-contenedores/menu-contenedores.component').then(m => m.MenuContenedoresComponent)
  },
  {
    path: 'menu-contenedores/:codNave/:bay/:filtro',
    loadComponent: () => import('./pages/control-abordo/menu-contenedores/menu-contenedores.component').then(m => m.MenuContenedoresComponent)
  },
  {
    path: 'menu-gestion/:contenedor', 
    loadComponent: () => import('./pages/control-abordo/menu-gestion/menu-gestion.component').then(m => m.MenuGestionComponent)
  },
];