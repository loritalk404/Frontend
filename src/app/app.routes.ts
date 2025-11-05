import { Routes } from '@angular/router';

export const routes: Routes = [
    // La ruta por defecto lleva al Inicio
    {
        path: '',
        redirectTo: 'inicio',
        pathMatch: 'full'
    },
    
    // Inicio (Landing Page)
    {
        path: 'inicio',
        loadComponent: () => import('./pages/inicio/inicio.component')
            .then((m: any) => m.InicioComponent ?? m.default),
        title: 'Inicio - LoriTalk'
    },

    // Perfil Historieta
    {
        path: 'perfil',
        loadComponent: () => import('./pages/perfil-historieta/perfil-historieta.component')
            .then((m: any) => m.PerfilHistorietaComponent ?? m.default),
        title: 'Mi Perfil - LoriTalk'
    },

    // Zona de Citas
    {
        path: 'citas',
        loadComponent: () => import('./pages/citas/citas.component')
            .then((m: any) => m.CitasComponent ?? m.default),
        title: 'Zona de Citas - LoriTalk'
    },

    // Confesiones
    {
        path: 'confesiones',
        loadComponent: () => import('./pages/confesiones/confesiones.component')
            .then((m: any) => m.ConfesionesComponent ?? m.default),
        title: 'Confesiones - LoriTalk'
    },

    // Eventos
    {
        path: 'eventos',
        loadComponent: () => import('./pages/eventos/eventos.component')
            .then((m: any) => m.EventosComponent ?? m.default),
        title: 'Eventos - LoriTalk'
    },

    // Foros
    {
        path: 'foros',
        loadComponent: () => import('./pages/foros/foros.component')
            .then((m: any) => m.ForosComponent ?? m.default),
        title: 'Foros - LoriTalk'
    },

    // Chat IA
    {
        path: 'chat',
        loadComponent: () => import('./pages/chat-ia/chat-ia')
            .then((m: any) => m.ChatIaComponent ?? m.default),
        title: 'Chat IA - LoriTalk'
    }
];