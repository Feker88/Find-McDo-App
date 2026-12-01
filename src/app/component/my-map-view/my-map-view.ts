import { Component, EventEmitter, Input, Output, SimpleChanges} from '@angular/core';
import { LeafletDirective} from '@bluehalo/ngx-leaflet';
import {latLng, MapOptions, tileLayer} from 'leaflet';
import { City } from '../../models/city';
import { Restaurant } from '../../models/restaurants';
@Component({
  selector: 'app-my-map-view',
  imports: [LeafletDirective],
  templateUrl: './my-map-view.html',
  styleUrl: './my-map-view.scss',
})
export class MyMapView {

  //Input to receive value from home component
@Input() city: City |undefined

//output to  emit restaurant to overlay
@Output() macdoSelected = new EventEmitter<Restaurant>(); 


public options: MapOptions = 
  { 
    zoom : 6.2,
    center : latLng(46.603354, 1.8883335),
    layers: [
      tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',
              {attribution:'&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
                maxZoom :19
              }
      )
    ]  
  };
//log values changes to test the search-->home-->map flow

  ngOnChanges(changes: SimpleChanges<MyMapView>) {
    if (changes.city) {
      console.log(`Previous city: ${JSON.stringify(changes.city.previousValue)}`);
      console.log(`Current city : ${JSON.stringify(changes.city.currentValue)}`);
       console.log(`Is first ${JSON.stringify(changes.city.firstChange)}`);
    }

    //Hard coded restaurant @ouput to send to  Home page ; --> thoem to be replaced by map marks
this.macdoSelected.emit({
  id: 1, name: 'macdo bussy', address: 'Bussy saint george',
  latitude: 48.836405, longitude: 2.710045,
});    
  }
  
  
}