import { Component } from '@angular/core';
import { MyMapView } from '../../component/my-map-view/my-map-view';
import { Search } from '../../component/search/search';
import { Overlay } from '../../component/overlay/overlay';
import { City } from '../../models/city';
import { Restaurant } from '../../models/restaurants';

@Component({
  selector: 'app-home',
  imports: [MyMapView, Search, Overlay],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {


public city: City  = {name:"Bussy-saint-george",latitude:48.836405,longitude:2.710045};
public restaurant: Restaurant|undefined


public onCitySelected(_city:City) 
{  
  this.city = _city;  
}

public onRestaurantSelected(_restau: Restaurant) 
{
  this.restaurant = _restau;
}

onRestaurantChoice(_choice: Restaurant) {
  this.restaurant = _choice;
  console.log(`choice done: ${this.restaurant}`)
}
}
