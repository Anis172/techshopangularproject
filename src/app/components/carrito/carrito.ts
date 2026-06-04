import { Component } from '@angular/core';
import {CarritoService} from '../../services/carrito.service';
import {inject} from '@angular/core';

@Component({
  selector: 'app-carrito',
  imports: [],
  templateUrl: './carrito.html',
  styleUrl: './carrito.css',
})
export class Carrito {
  carritoService= inject(CarritoService)

}
