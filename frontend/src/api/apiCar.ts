
import { Car } from "../types/car.types";

const API_BASE_URL = process.env.REACT_APP_API_BASE_URL;

export const fetchCars = async (): Promise<Car[]> => {
  const response = await fetch(`${API_BASE_URL}/car`);

  if (!response.ok) {
    throw new Error("Failed to fetch cars");
  }

  const data = await response.json();

  return data;
};
