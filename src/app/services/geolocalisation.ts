import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { NominatimPlace } from '../models/nominatim-place';
import { environment } from '../../environments/environment';
import { Observable,map } from 'rxjs';
import { City } from '../models/city';

@Injectable({
  providedIn: 'root',
})
export class Geolocalisation {

    
private readonly http = inject(HttpClient);


    private get(action: string, params:HttpParams)    {
        return this.http.get<NominatimPlace[]>(`${environment.baseUrl}${action}`,{params});
    }

    public searchCity(data : string) : Observable<City[]>
    {
      const params = new HttpParams()
        .set('q', data)
        .set('format', 'jsonv2')
        .set('limit', 5)
        .set('countrycodes', 'fr');

      return this.get('/search', params).pipe(
        
        map((responses :NominatimPlace[]) =>
            responses.map((response) =>
            ({
              id: response.place_id,
              name: response.name,
               latitude: Number(response.lat),
              longitude: Number(response.lon),
              boundingBox: {
              south: Number(response.boundingbox[0]),
              north: Number(response.boundingbox[1]),
              west: Number(response.boundingbox[2]),
              east: Number(response.boundingbox[3]),
            },
            })))
        );      
    }
}
