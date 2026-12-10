
import { render, screen, fireEvent } from "@testing-library/react";
import InventorySection from "./InventorySection";
import type { Car } from "../../types/car.types";

// Mock child components
jest.mock("../Loader/Loader", () => () => (
  <div>Loading car inventory...</div>
));

jest.mock("../ErrorPage/ErrorPage", () => (props: any) => (
  <div>
    <p>{props.message}</p>
    <button onClick={props.onRetry}>Retry</button>
  </div>
));

jest.mock("../CarList/CarList", () => (props: any) => (
  <div>
    {props.cars.map((car: Car) => (
      <p key={car.id}>{car.model}</p>
    ))}
  </div>
));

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
];

describe("InventorySection Component", () => {
  const mockOnRetry = jest.fn();

  test("should display loader when loading is true", () => {
    render(
      <InventorySection
        cars={[]}
        loading={true}
        error={null}
        onRetry={mockOnRetry}
      />
    );

    expect(
      screen.getByText("Loading car inventory...")
    ).toBeInTheDocument();
  });

  test("should display error message when error exists", () => {
    render(
      <InventorySection
        cars={[]}
        loading={false}
        error="Failed to fetch cars"
        onRetry={mockOnRetry}
      />
    );

    expect(
      screen.getByText("Failed to fetch cars")
    ).toBeInTheDocument();
  });

  test("should call onRetry when retry button is clicked", () => {
    render(
      <InventorySection
        cars={[]}
        loading={false}
        error="Failed to fetch cars"
        onRetry={mockOnRetry}
      />
    );

    fireEvent.click(screen.getByRole("button", { name: "Retry" }));

    expect(mockOnRetry).toHaveBeenCalledTimes(1);
  });

  test("should display empty message when no cars are available", () => {
    render(
      <InventorySection
        cars={[]}
        loading={false}
        error={null}
        onRetry={mockOnRetry}
      />
    );

    expect(
      screen.getByText("No cars available.")
    ).toBeInTheDocument();
  });

  test("should display car list when cars are available", () => {
    render(
      <InventorySection
        cars={mockCars}
        loading={false}
        error={null}
        onRetry={mockOnRetry}
      />
    );

    expect(screen.getByText("Focus")).toBeInTheDocument();
    expect(screen.getByText("City")).toBeInTheDocument();
  });

  test("should not display car list when loading", () => {
    render(
      <InventorySection
        cars={mockCars}
        loading={true}
        error={null}
        onRetry={mockOnRetry}
      />
    );

    expect(screen.queryByText("Focus")).not.toBeInTheDocument();
  });

  test("should not display empty message when error exists", () => {
    render(
      <InventorySection
        cars={[]}
        loading={false}
        error="Something went wrong"
        onRetry={mockOnRetry}
      />
    );

    expect(
      screen.queryByText("No cars available.")
    ).not.toBeInTheDocument();
  });
});
