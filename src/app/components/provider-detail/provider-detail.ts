import {Component, inject, signal} from '@angular/core';
import {Provider} from '../../services/provider';
import {ProviderModel} from '../../models/provider.model';
import {Route} from '@angular/router';
import {ActivatedRoute} from '@angular/router';
import {Phone} from '../../services/phone';

@Component({
  selector: 'app-provider-detail',
  imports: [],
  templateUrl: './provider-detail.html',
  styleUrl: './provider-detail.css',
})
export class ProviderDetail {
  public  providerservice=inject(Provider)
  public phoneservice=inject(Phone);
  public route= inject(ActivatedRoute)
  protected provider= signal<ProviderModel | undefined>(undefined);
  protected providerId!:number;
  ngOnInit(){
    this.providerId= +this.route.snapshot.params['id'];
    this.provider.set(this.providerservice.getproviderById(this.providerId));

  }
  getProvider(){
    return this.provider.set(this.providerservice.getproviderById(this.providerId));
  }
  getPhones(){
    return this.phoneservice.getPhonesByproviderid(this.providerId);
  }
}
