import { Component, signal } from '@angular/core';
import {RouterLink, RouterOutlet} from '@angular/router';
import {PhoneList} from './components/phone-list/phone-list';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, PhoneList, RouterLink],
  standalone:true,
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('phoneshopangular');
}
