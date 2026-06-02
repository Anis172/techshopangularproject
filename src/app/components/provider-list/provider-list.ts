import { Component , inject } from '@angular/core';
import {Provider} from '../../services/provider';
import {RouterLink} from '@angular/router';



@Component({
  selector: 'app-provider-list',
  imports: [
    RouterLink
  ],standalone:true,
  templateUrl: './provider-list.html',
  styleUrl: './provider-list.css',
})
export class ProviderList {
 public providerservice= inject(Provider);
  protected readonly RouterLink = RouterLink;
}
