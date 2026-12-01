export interface City {
  id: number;
  name: string;
  latitude: number;
  longitude: number;
  boundingBox: BoundingBox;
}
export interface BoundingBox {
  south: number;
  north: number;
  west: number;
  east: number;
}