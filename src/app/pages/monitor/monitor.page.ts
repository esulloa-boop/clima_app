import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  IonHeader, IonToolbar, IonTitle, IonContent,
  IonCard, IonCardHeader, IonCardTitle, IonCardSubtitle, IonCardContent,
  IonItem, IonInput, IonButton,
  IonGrid, IonRow, IonCol, IonSpinner
} from '@ionic/angular';
import { WeatherService } from '../../services/weather';
import { WeatherResponse } from '../../models/weather.model';

@Component({
  selector: 'app-monitor',
  templateUrl: './monitor.page.html',
  styleUrls: ['./monitor.page.scss'],
  standalone: true,
  imports: [
    CommonModule, FormsModule,
    IonHeader, IonToolbar, IonTitle, IonContent,
    IonCard, IonCardHeader, IonCardTitle, IonCardSubtitle, IonCardContent,
    IonItem, IonInput, IonButton,
    IonGrid, IonRow, IonCol, IonSpinner
  ],
})
export class MonitorPage implements OnInit {
  private weatherService = inject(WeatherService);
  private cdr = inject(ChangeDetectorRef);

  latitud: number = -2.9001;
  longitud: number = -79.0059;
  ubicacionActual: string = 'Cuenca, Ecuador';

  ciudades = [
    { nombre: 'Cuenca', lat: -2.9001, lon: -79.0059 },
    { nombre: 'Quito', lat: -0.1807, lon: -78.4678 },
    { nombre: 'Guayaquil', lat: -2.1894, lon: -79.8891 },
  ];

  clima?: WeatherResponse;
  cargando: boolean = false;
  errorMsg: string = '';

  ngOnInit() {
    this.consultarClima();
  }

  seleccionarCiudad(ciudad: { nombre: string; lat: number; lon: number }) {
    this.latitud = ciudad.lat;
    this.longitud = ciudad.lon;
    this.ubicacionActual = ciudad.nombre;
    this.consultarClima();
  }

  consultarManual() {
    this.ubicacionActual = `Coordenadas (${this.latitud}, ${this.longitud})`;
    this.consultarClima();
  }

  consultarClima() {
    this.cargando = true;
    this.errorMsg = '';
    this.cdr.detectChanges();

    this.weatherService.getWeather(this.latitud, this.longitud).subscribe({
      next: (datos) => {
        this.clima = datos;
        this.cargando = false;
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('Error API:', err);
        this.errorMsg = 'Error al obtener datos de Open-Meteo. Verifica tu conexión o coordenadas.';
        this.cargando = false;
        this.cdr.detectChanges();
      },
    });
  }
}