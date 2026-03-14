
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DriverCardComponent } from './driver-card/driver-card.component';

interface Driver {
  name: string;
  car: string;
  phone: string;
  location: string;
  rating: number;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, DriverCardComponent],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {

  drivers: Driver[] = [
    {name:'Michael Nguyen', car:'Pontiac - White - 586 5GX', phone:'0903001276', location:'Saigon', rating:4.5},
    {name:'Loki Bright', car:'Pontiac - White - 586 5GX', phone:'0903001276', location:'Saigon', rating:4.5},
    {name:'Michael Nguyen', car:'Pontiac - White - 586 5GX', phone:'0903001276', location:'Saigon', rating:4.5},
    {name:'Michael Nguyen', car:'Pontiac - White - 586 5GX', phone:'0903001276', location:'Saigon', rating:4.5},
    {name:'Loki Bright', car:'Pontiac - White - 586 5GX', phone:'0903001276', location:'Saigon', rating:4.5},
    {name:'Michael Nguyen', car:'Pontiac - White - 586 5GX', phone:'0903001276', location:'Saigon', rating:4.5},
    {name:'Michael Nguyen', car:'Pontiac - White - 586 5GX', phone:'0903001276', location:'Saigon', rating:4.5},
    {name:'Michael Nguyen', car:'Pontiac - White - 586 5GX', phone:'0903001276', location:'Saigon', rating:4.5},
    {name:'Michael Nguyen', car:'Pontiac - White - 586 5GX', phone:'0903001276', location:'Saigon', rating:4.5}
  ];
}
