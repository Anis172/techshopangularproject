import { Injectable ,inject ,signal } from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {ProviderModel} from '../models/provider.model';
import {Observable} from 'rxjs';
import {PhoneModel} from '../models/phone.model';
import {Phone} from './phone';


@Injectable({
  providedIn: 'root',
})
export class Provider {
  private http= inject(HttpClient);
  public providers=signal<ProviderModel[]>([]);
  public phones=signal<PhoneModel[]>([]);

constructor() {
  this.listar().subscribe(provider=>this.providers.set(provider));
}
  listar():Observable<ProviderModel[]>{
  return this.http.get<ProviderModel[]>("providers.json");
}

getproviderById(id:number):ProviderModel|undefined{
  return this.providers().find(provider=>provider.id===id);
}



}
