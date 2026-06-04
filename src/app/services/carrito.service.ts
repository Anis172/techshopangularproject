import { Injectable } from '@angular/core';
import {signal} from '@angular/core';
import {inject} from '@angular/core';
import { CarritoModel } from '../models/CarritoModel';
import { PhoneModel } from '../models/phone.model';
import {Router} from '@angular/router';


@Injectable({
  providedIn: 'root',
})
export class CarritoService {
  carrito = signal<CarritoModel[]>([]);
  router=inject(Router);

  addtoCarrito(phone:PhoneModel){
    const existing= this.carrito().find(c=>c.phone.id==phone.id);
    if(existing){
      existing.cantidad++;

      this.carrito.set(this.carrito().map(item =>
        item.phone.id === phone.id ? { ...item, cantidad: item.cantidad + 1 } : item
      ));
    }else{
      this.carrito.update(items=>[...items,{phone,cantidad:1}])

    }
    this.router.navigate(['carrito']);
  }
  eliminarProducto(carrito:CarritoModel){
    const existing= this.carrito().find(cart=>cart.phone.id==carrito.phone.id)
    if(existing){
      if(existing.cantidad<=1){
        this.carrito.set(this.carrito().filter(c=>c.phone.id!==carrito.phone.id))

      }else{
        this.carrito.set(this.carrito().map(item =>
          item.phone.id === carrito.phone.id ? { ...item, cantidad: item.cantidad - 1 } : item
        ));
      }


    }else{
      alert("este producto no existe")
    }
  }
  totalprice(){
    return this.carrito().reduce((acc,cur)=>cur.phone.price*cur.cantidad+acc,0)
  }

}
