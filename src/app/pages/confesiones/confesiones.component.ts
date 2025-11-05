import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-confesiones',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="container mx-auto px-4 py-8">
      <h1 class="text-3xl font-bold mb-6">Confesiones</h1>
      <div class="grid md:grid-cols-2 gap-6">
        <div class="bg-white rounded-lg shadow p-6">
          <h2 class="text-xl font-semibold mb-4">Hacer una Confesión</h2>
          <textarea
            class="w-full p-3 border rounded-lg"
            rows="4"
            placeholder="Escribe tu confesión anónima aquí..."
          ></textarea>
          <button class="mt-4 bg-red-500 text-white px-6 py-2 rounded-lg hover:bg-red-600">
            Publicar
          </button>
        </div>
        <div class="bg-white rounded-lg shadow p-6">
          <h2 class="text-xl font-semibold mb-4">Confesiones Recientes</h2>
          <p class="text-gray-600 mb-4">¡Próximamente! Aquí aparecerán las confesiones más recientes.</p>
        </div>
      </div>
    </div>
  `
})
export class ConfesionesComponent {}