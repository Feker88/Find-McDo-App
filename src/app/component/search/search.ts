import { Component, EventEmitter, Output, signal} from '@angular/core';
import { City } from '../../models/city';
import {Geolocalisation} from '../../services/geolocalisation';

@Component({
  selector: 'app-search',
  imports: [],
  templateUrl: './search.html',
  styleUrl: './search.scss',
})
export class Search {

// ouput to emit event with the city input to search
  @Output() citySelected = new EventEmitter<City>();
  // public value: string='';
  
  // Signal qui contien tun tableau
  protected cityList = signal<City[]>([])

  constructor(private geoLoc: Geolocalisation){
  }

public searchCity(cityInput:string) {


 this.geoLoc.searchCity(cityInput).subscribe({
 next: response =>{

  this.cityList.set(response);
     console.log("appel nopinatim success");
 },
});
}

chooseCityFromList(city: City) {
  this.citySelected.emit(
    {
      id:city.id,
      name:city.name,
      latitude:city.latitude,
      longitude:city.longitude,
        boundingBox: city.boundingBox,
    })

  this.cityList.set([]);
}

}
