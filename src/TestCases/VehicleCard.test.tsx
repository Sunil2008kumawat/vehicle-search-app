import React from "react";
import { render, screen } from "@testing-library/react";
import VehicleCard from "../components/VehicleCard";
import { Vehicle } from "../types/Vehicle";

const mockVehicle: Vehicle = {
  id: 1,
  make: "Toyota",
  model: "Camry",
  trim: "LE",
  year: 2020,
  color: "White",
  mileage: 15000,
  price: 22000,
  image: "https://example.com/car.jpg",
  zipcode: "90001",
};

describe("VehicleCard", () => {
  it("renders vehicle details", () => {
    render(<VehicleCard vehicle={mockVehicle} />);
    expect(screen.getByText(/2020 • Toyota Camry/i)).toBeInTheDocument();
    expect(screen.getByText(/LE • 15,000 miles • White/i)).toBeInTheDocument();
    expect(screen.getByText(/\$22,000\/mo/i)).toBeInTheDocument();
    expect(screen.getByAltText(/Toyota Camry/i)).toBeInTheDocument();
  });
});