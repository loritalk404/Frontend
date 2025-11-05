import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-inicio',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './inicio.component.html',
  styleUrls: ['./inicio.component.css']
})
export class InicioComponent {
  destacados = [
    {
      titulo: 'Nuevas Historias',
      imagen: 'assets/historias.jpg',
      descripcion: 'Descubre las últimas historias publicadas por nuestra comunidad'
    },
    {
      titulo: 'Eventos Próximos',
      imagen: 'assets/eventos.jpg',
      descripcion: 'No te pierdas los eventos más esperados de la temporada'
    },
    {
      titulo: 'Citas Destacadas',
      imagen: 'assets/citas.jpg',
      descripcion: 'Conoce a personas increíbles que comparten tus intereses'
    }
  ];

  estadisticas = {
    usuarios: '10,000+',
    historias: '5,000+',
    eventos: '200+',
    confesiones: '15,000+'
  };
}