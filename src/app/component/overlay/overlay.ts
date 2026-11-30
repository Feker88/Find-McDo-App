import { Component, EventEmitter, Input, Output, SimpleChanges } from '@angular/core';
import { Restaurant } from '../../models/restaurants';

@Component({
  selector: 'app-overlay',
  imports: [],
  templateUrl: './overlay.html',
  styleUrl: './overlay.scss',
})
export class Overlay {
// input to receive restaurant from home
@Input() restaurant: Restaurant |undefined

// ouput to emit event with the city input to search
  @Output() restaurantChoice= new EventEmitter<Restaurant>();

//log values changes to test the map-->home-->overlay flow
  ngOnChanges(changes: SimpleChanges<Overlay>) {
    if (changes.restaurant) {
      console.log(`Previous restaurant: ${JSON.stringify(changes.restaurant.previousValue)}`);
      console.log(`Current restaurant : ${JSON.stringify(changes.restaurant.currentValue)}`);
       console.log(`Is first ${JSON.stringify(changes.restaurant.firstChange)}`);
    }
  }

  Continue() {
throw new Error('Method not implemented.');
}
  
}
