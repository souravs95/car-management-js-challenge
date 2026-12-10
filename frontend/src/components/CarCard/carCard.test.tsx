
import { render, screen } from "@testing-library/react";
import CarCard from "./CarCard";
import type { Car } from "../../types/car.types";

const mockCar: Car = {
  id: 1,
  make: "Ford",
  model: "Focus",
  year: 2022,
  colour: "Blue",
  price: 2000000,
};

describe("CarCard Component", () => {
  test("should render car model", () => {
    render(<CarCard car={mockCar} />);

    expect(
      screen.getByRole("heading", { name: "Focus" })
    ).toBeInTheDocument();
  });

  test("should render car make", () => {
    render(<CarCard car={mockCar} />);

    expect(screen.getByText("Ford")).toBeInTheDocument();
  });

  test("should render car price", () => {
    render(<CarCard car={mockCar} />);

    expect(screen.getByText("2000000")).toBeInTheDocument();
  });

  test("should render car year", () => {
    render(<CarCard car={mockCar} />);

    expect(screen.getByText("2022")).toBeInTheDocument();
  });

  test("should render car colour", () => {
    render(<CarCard car={mockCar} />);

    expect(screen.getByText("Blue")).toBeInTheDocument();
  });

  test("should render car details inside an article", () => {
    const { container } = render(<CarCard car={mockCar} />);

    expect(container.querySelector("article")).toBeInTheDocument();
  });
});
