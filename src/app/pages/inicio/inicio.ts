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
      // NUEVO LINK 1
      imagen: 'https://www.mcnews.com.au/wp-content/uploads/2023/01/Honda-CB750-CB750-K1.jpg'
    },
    {
      nombre: 'Bonneville T120',
      marca: 'Triumph',
      anio: 1959,
      // NUEVO LINK 2
      imagen: 'https://images.unsplash.com/photo-1591637333184-19aa84b3e01f?w=600'
    },
    {
      nombre: 'R75',
      marca: 'BMW',
      anio: 1941,
      // NUEVO LINK 3
      imagen: 'https://images.unsplash.com/photo-1599819811279-d5ad9cccf838?w=600'
    }
  ];

}