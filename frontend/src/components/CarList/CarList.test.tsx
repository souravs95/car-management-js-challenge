

import { render, screen } from "@testing-library/react";
import CarList from "./CarList";
import type { Car } from "../../types/car.types";

const mockCars: Car[] = [
  {
    id: 1,
    make: "Ford",
    model: "Focus",
    year: 2022,
    colour: "Blue",
    price: 2000000,
  },
  {
    id: 2,
    make: "Honda",
    model: "City",
    year: 2023,
    colour: "Red",
    price: 1500000,
  },
  {
    id: 3,
    make: "Maruti",
    model: "Baleno",
    year: 2023,
    colour: "White",
    price: 800000,
  },
];

describe("CarList Component", () => {
  test("should render all car cards", () => {
    render(<CarList cars={mockCars} />);

    expect(screen.getByText("Focus")).toBeInTheDocument();
    expect(screen.getByText("City")).toBeInTheDocument();
    expect(screen.getByText("Baleno")).toBeInTheDocument();
  });

  test("should render the correct number of car cards", () => {
    const { container } = render(<CarList cars={mockCars} />);

    const carCards = container.querySelectorAll(".car-card");

    expect(carCards).toHaveLength(3);
  });

  test("should render an empty list when no cars are provided", () => {
    const { container } = render(<CarList cars={[]} />);

    const carCards = container.querySelectorAll(".car-card");

    expect(carCards).toHaveLength(0);
  });

  test("should render car details correctly", () => {
    render(<CarList cars={mockCars} />);

    expect(screen.getByText("Ford")).toBeInTheDocument();
    expect(screen.getByText("2022")).toBeInTheDocument();
    expect(screen.getByText("Blue")).toBeInTheDocument();
    expect(screen.getByText("2000000")).toBeInTheDocument();
  });

  test("should render the car-list container", () => {
    const { container } = render(<CarList cars={mockCars} />);

    expect(container.querySelector(".car-list")).toBeInTheDocument();
  });
});
