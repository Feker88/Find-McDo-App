import { Component, EventEmitter, Output} from '@angular/core';
import { City } from '../../models/city';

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


public searchCity(cityInput:string) {

  // API to implement
  this.citySelected.emit({name:cityInput,latitude:48.836405,longitude:2.710045})

}
}
