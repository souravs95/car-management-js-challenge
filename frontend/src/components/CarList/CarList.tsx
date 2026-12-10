import type { Car } from "../../types/car.types";
import CarCard from "../CarCard/CarCard.tsx";
import "./CarList.css";

interface CarListProps {
  cars: Car[];
}

const CarList = ({ cars }: CarListProps) => {
  console.log(cars);
  return (
    <div className="car-list">
      {cars.map((car) => (
        <CarCard key={car.id} car={car} />
      ))}
    </div>
  );
};

export default CarList;
