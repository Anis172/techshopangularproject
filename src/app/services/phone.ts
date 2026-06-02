import { Injectable } from '@angular/core';
import {signal} from '@angular/core';
import {Observable} from 'rxjs';
import {HttpClient} from '@angular/common/http';
import {inject} from '@angular/core';

import {PhoneModel} from '../models/phone.model';

@Injectable({
  providedIn: 'root',
})
export class Phone {
 private http =inject(HttpClient);
 public phones= signal<PhoneModel[]>([]);

 constructor() {
   this.listar().subscribe(phone=>this.phones.set(phone));
 }
  listar():Observable<PhoneModel[]>{
    return this.http.get<PhoneModel[]>('phones.json');

  }
  getPhonesByproviderid(id:number){
   return this.phones().filter(phone=>phone.providerId===id);
  }


}
