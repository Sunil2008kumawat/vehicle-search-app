import React from "react";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import Home from "../pages/Home";

// Mocking vehicle data
jest.mock("../data/vehicles", () => ({
  vehicles: [
    {
      id: 1,
      make: "Toyota",
      model: "Camry",
      trim: "LE",
      year: 2020,
      color: "White",
      mileage: 15000,
      price: 22000,
      image: "img1.jpg",
      zipcode: "90001",
    },
    {
      id: 2,
      make: "Honda",
      model: "Civic",
      trim: "EX",
      year: 2019,
      color: "Black",
      mileage: 18000,
      price: 19500,
      image: "img2.jpg",
      zipcode: "90002",
    },
  ],
}));

describe("Home", () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  afterEach(() => {
    window.localStorage.clear();
  });

  // Test: Should render all vehicles initially
  it("renders all vehicles by default", () => {
    render(<Home />);
    expect(screen.getByText(/Toyota Camry/i)).toBeInTheDocument();
    expect(screen.getByText(/Honda Civic/i)).toBeInTheDocument();
  });

  // Test: Filters vehicles by make
  it("filters by make", () => {
    render(<Home />);
    fireEvent.change(screen.getByLabelText(/Make/i), {
      target: { value: "Toyota" },
    });

    expect(screen.getByText(/Toyota Camry/i)).toBeInTheDocument();
    expect(screen.queryByText(/Honda Civic/i)).not.toBeInTheDocument();
  });

  //  Test: Shows empty state when no vehicle matches ZIP
  it("shows empty state when no vehicles match", async () => {
    window.localStorage.setItem("user_zip", "90001");
    render(<Home />);

    // Wait for initial vehicle render
    await screen.findByText(/Toyota Camry/i);

    // Open ZIP modal
    fireEvent.click(screen.getByText(/Enter ZIP Code/i));

    // Enter a valid ZIP with no matches
    const zipInput = await screen.findByPlaceholderText(/Enter ZIP code/i);
    fireEvent.change(zipInput, { target: { value: "99999" } });

    // Click Update button
    const updateButton = await screen.findByTestId("update-zip");
    fireEvent.click(updateButton);

    // Expect empty state to appear
    expect(
      await screen.findByText(/No vehicles found for your search/i)
    ).toBeInTheDocument();
  });

  //  Test: Reset filters shows all vehicles again
  it("reset button shows all vehicles", async () => {
    window.localStorage.setItem("user_zip", "90001");
    render(<Home />);

    // Apply filter
    fireEvent.change(screen.getByLabelText(/Make/i), {
      target: { value: "Toyota" },
    });

    // Click Reset
    fireEvent.click(screen.getByText(/Reset/i));

    // Wait for all vehicles to be visible again
    await waitFor(() => {
      expect(screen.getByText(/Toyota Camry/i)).toBeInTheDocument();
      expect(screen.getByText(/Honda Civic/i)).toBeInTheDocument();
    });
  });
});
