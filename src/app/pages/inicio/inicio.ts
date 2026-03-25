import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { HeaderComponent } from '../../shared/header/header';
import { FooterComponent } from '../../shared/footer/footer';

interface Moto {
  nombre: string;
  marca: string;
  anio: number;
  imagen: string;
}

@Component({
  selector: 'app-inicio',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    HeaderComponent,
    FooterComponent
  ],
  templateUrl: './inicio.html',
  styleUrls: ['./inicio.css']
})
export class InicioComponent {

  motos: Moto[] = [
    {
      nombre: 'CB750',
      marca: 'Honda',
      anio: 1969,
      imagen: 'moto1.jpg'
    },
    {
      nombre: 'Bonneville T120',
      marca: 'Triumph',
      anio: 1959,
      imagen: 'moto2.jpg'
    },
    {
      nombre: 'R75',
      marca: 'BMW',
      anio: 1941,
      imagen: 'moto3.jpg'
    }
  ];

}