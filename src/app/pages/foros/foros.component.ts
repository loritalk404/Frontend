import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-foros',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="container mx-auto px-4 py-8">
      <h1 class="text-3xl font-bold mb-6">Foros de Discusión</h1>
      <div class="grid md:grid-cols-4 gap-6">
        <!-- Lista de Categorías -->
        <div class="md:col-span-1">
          <h2 class="text-xl font-semibold mb-4">Categorías</h2>
          <div class="bg-white rounded-lg shadow p-4">
            <ul class="space-y-2">
              <li class="hover:bg-gray-50 p-2 rounded cursor-pointer">Anime y Manga</li>
              <li class="hover:bg-gray-50 p-2 rounded cursor-pointer">Videojuegos</li>
              <li class="hover:bg-gray-50 p-2 rounded cursor-pointer">Música</li>
              <li class="hover:bg-gray-50 p-2 rounded cursor-pointer">Arte</li>
              <li class="hover:bg-gray-50 p-2 rounded cursor-pointer">Tecnología</li>
            </ul>
          </div>
        </div>
        
        <!-- Temas Recientes -->
        <div class="md:col-span-3">
          <h2 class="text-xl font-semibold mb-4">Temas Recientes</h2>
          <div class="bg-white rounded-lg shadow divide-y">
            <div class="p-4">
              <p class="text-gray-600">¡Próximamente! Aquí aparecerán los temas de discusión más recientes.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  `
})
export class ForosComponent {}