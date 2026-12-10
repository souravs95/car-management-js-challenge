
export interface Car {
  id: number;
  make: string;
  model: string;
  year: number;
  colour: string;
  price: number | string;
}

export interface CarApiResponse {
  data: Car[];
}
