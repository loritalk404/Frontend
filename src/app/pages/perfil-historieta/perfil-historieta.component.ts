import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { PerfilHistorietaService, Historieta } from './perfil-historieta.service';

@Component({
  selector: 'app-perfil-historieta',
  standalone: true,
  imports: [CommonModule, HttpClientModule],
  providers: [PerfilHistorietaService],
  templateUrl: './perfil-historieta.component.html',
  styleUrls: ['./perfil-historieta.component.css']
})
export class PerfilHistorietaComponent implements OnInit {
  profileName = 'Nombre de Usuario';
  subscriptions = 124;
  followers = 980;

  featured: Historieta | null = null;
  gallery: Historieta[] = [];

  constructor(private perfilService: PerfilHistorietaService) {
    console.log('PerfilHistorietaComponent: Inicializado');
  }

  ngOnInit(): void {
    // Load featured and gallery from service (mock by default)
    this.perfilService.getFeatured().subscribe(f => (this.featured = f));
    this.perfilService.getGallery().subscribe(g => (this.gallery = g));
  }
}
