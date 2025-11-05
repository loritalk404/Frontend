import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';

export interface Historieta {
  id: number;
  title: string;
  coverUrl?: string;
  author: string;
  description?: string;
}

@Injectable({ providedIn: 'root' })
export class PerfilHistorietaService {
  // URL base del backend
  baseUrl = 'http://localhost:8080';
  
  // Temporalmente usando mock hasta que el backend esté listo
  useMock = true;
  
  constructor(private http: HttpClient) {
    console.log('PerfilHistorietaService: Inicializado, usando ' + (this.useMock ? 'datos mock' : this.baseUrl));
  }

  getFeatured(): Observable<Historieta> {
    if (this.useMock) {
      return of({
        id: 1,
        title: 'La Gran Aventura (mock)',
        coverUrl: 'https://via.placeholder.com/300x180.png?text=Portada+Mock',
        author: 'Autor Mock',
        description: 'Descripción mock de la historieta destacada.'
      });
    }
    return this.http.get<Historieta>(`${this.baseUrl}/api/historietas/featured`);
  }

  getGallery(): Observable<Historieta[]> {
    if (this.useMock) {
      return of([
        { id: 2, title: 'Capítulo 1 (mock)', coverUrl: 'https://via.placeholder.com/140.png?text=Cap+1', author: 'Autor Mock' },
        { id: 3, title: 'Capítulo 2 (mock)', coverUrl: 'https://via.placeholder.com/140.png?text=Cap+2', author: 'Autor Mock' },
        { id: 4, title: 'Especial (mock)', coverUrl: 'https://via.placeholder.com/140.png?text=Especial', author: 'Autor Mock' }
      ]);
    }
    return this.http.get<Historieta[]>(`${this.baseUrl}/api/historietas`);
  }
}
