import { Routes } from '@angular/router';
import {ProviderList} from './components/provider-list/provider-list';
import {PhoneList} from './components/phone-list/phone-list';
import {ProviderDetail} from './components/provider-detail/provider-detail';
import {PhoneDetail} from './components/phone-detail/phone-detail';
import { Carrito } from './components/carrito/carrito';

export const routes: Routes = [
  { path: '',component:PhoneList},{path:'providers',component:ProviderList },{path:'providers/:id',component:ProviderDetail},{path:'phones/:id',component:PhoneDetail},
  {path:'carrito',component:Carrito}

];
