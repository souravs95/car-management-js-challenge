
import type { Car } from "../../types/car.types";
import "./CarCard.css";

interface CarCardProps {
  car: Car;
}

const CarCard = ({ car }: CarCardProps) => {
  const { make, model, year, colour, price } = car;

  return (
    <article className="car-card">
      <h3>{model}</h3>

      <p className="car-make">{make}</p>

      <p className="car-price">{price}</p>

      <div className="car-meta">
        <span>{year}</span>
        <span>{colour}</span>
      </div>
    </article>
  );
};

export default CarCard;
