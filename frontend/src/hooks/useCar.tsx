
import { useCallback, useEffect, useState } from "react";
import { fetchCars } from "../api/apiCar.ts";
import { Car } from "../types/car.types";

interface UseCarsReturn {
  cars: Car[];
  loading: boolean;
  error: string | null;
  retry: () => void;
}

const useCars = (): UseCarsReturn => {
  const [cars, setCars] = useState<Car[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const loadCars = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      const data = await fetchCars();

      setCars(data);
    } catch (err) {
      setError(
        "Something went wrong"
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadCars();
  }, [loadCars]);

  const retry = () => {
    loadCars();
  };

  return {
    cars,
    loading,
    error,
    retry
  };
};

export default useCars;
