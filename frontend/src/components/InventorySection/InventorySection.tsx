
import type { Car } from "../../types/car.types";
import CarList from "../CarList/CarList.tsx";
import Loader from "../Loader/Loader.tsx";
import ErrorPage from "../ErrorPage/ErrorPage.tsx";
import "./InventorySection.css";

interface InventorySectionProps {
  cars: Car[];
  loading: boolean;
  error: string | null;
  onRetry: () => void;
}

const InventorySection = ({
  cars,
  loading,
  error,
  onRetry,
}: InventorySectionProps) => {
  return (
    <section className="inventory-section">

      {loading && <Loader />}

      {!loading && error && (
        <ErrorPage
          message={error}
          onRetry={onRetry}
        />
      )}

      {!loading && !error && cars.length === 0 && (
        <p className="empty-message">
          No cars available.
        </p>
      )}

      {!loading && !error && cars.length > 0 && (
        <CarList cars={cars} />
      )}

    </section>
  );
};

export default InventorySection;
