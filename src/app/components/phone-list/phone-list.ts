import {Component, Signal,inject} from '@angular/core';
import {signal} from '@angular/core';
import {PhoneModel} from '../../models/phone.model';
import {Phone} from '../../services/phone';
import {ProviderModel} from '../../models/provider.model';
import {Provider} from '../../services/provider';
import {CarritoService} from '../../services/carrito.service';


@Component({
  selector: 'app-phone-list',
  standalone:true,
  imports: [],
  templateUrl: './phone-list.html',
  styleUrl: './phone-list.css',
})
export class PhoneList {
  public  phoneservice=inject(Phone);
  public carritoservice=inject(CarritoService);




}
