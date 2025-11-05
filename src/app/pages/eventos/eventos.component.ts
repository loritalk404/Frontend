import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-eventos',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="container mx-auto px-4 py-8">
      <h1 class="text-3xl font-bold mb-6">Eventos</h1>
      <div class="grid md:grid-cols-3 gap-6">
        <!-- Eventos Próximos -->
        <div class="md:col-span-2">
          <h2 class="text-xl font-semibold mb-4">Próximos Eventos</h2>
          <div class="space-y-4">
            <div class="bg-white rounded-lg shadow p-6">
              <div class="flex items-start">
                <div class="flex-1">
                  <h3 class="font-semibold text-lg">Speed Dating - Anime Lovers</h3>
                  <p class="text-gray-600">¡Próximamente! Evento especial para fans del anime.</p>
                  <p class="text-sm text-gray-500 mt-2">Fecha: Por determinar</p>
                </div>
                <button class="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600">
                  Interesado
                </button>
              </div>
            </div>
          </div>
        </div>
        
        <!-- Calendario -->
        <div class="bg-white rounded-lg shadow p-6">
          <h2 class="text-xl font-semibold mb-4">Calendario</h2>
          <p class="text-gray-600">¡Próximamente! Aquí podrás ver el calendario de eventos.</p>
        </div>
      </div>
    </div>
  `
})
export class EventosComponent {}