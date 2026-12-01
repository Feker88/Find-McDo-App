export interface NominatimPlace {
  place_id: number;
  name: string;
  display_name: string;
  lat: string; // l'API renvoie des chaînes
  lon: string;
  boundingbox: [south: string, north: string, west: string, east: string];
}
