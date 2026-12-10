
import { Car } from "../types/car.types";

const API_BASE_URL = "http://localhost:5000/api";

export const fetchCars = async (): Promise<Car[]> => {
  const response = await fetch(`${API_BASE_URL}/car`);

  if (!response.ok) {
    throw new Error("Failed to fetch cars");
  }

  const data = await response.json();

  return data;
};
