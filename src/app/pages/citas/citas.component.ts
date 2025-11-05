import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-citas',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="container mx-auto px-4 py-8">
      <h1 class="text-3xl font-bold mb-6">Zona de Citas</h1>
      <div class="grid md:grid-cols-3 gap-6">
        <div class="bg-white rounded-lg shadow p-6">
          <h2 class="text-xl font-semibold mb-4">Coincidencias</h2>
          <p class="text-gray-600">¡Próximamente! Aquí podrás ver tus coincidencias.</p>
        </div>
        <div class="bg-white rounded-lg shadow p-6">
          <h2 class="text-xl font-semibold mb-4">Mis Likes</h2>
          <p class="text-gray-600">¡Próximamente! Aquí aparecerán los perfiles que te han gustado.</p>
        </div>
        <div class="bg-white rounded-lg shadow p-6">
          <h2 class="text-xl font-semibold mb-4">Mensajes</h2>
          <p class="text-gray-600">¡Próximamente! Aquí podrás ver tus conversaciones.</p>
        </div>
      </div>
    </div>
  `
})
export class CitasComponent {}