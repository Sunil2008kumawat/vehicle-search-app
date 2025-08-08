import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import ZipSearch from "../components/ZipSearch";

describe("ZipSearch", () => {
  it("shows modal when forceOpen is true", () => {
    render(<ZipSearch onSearch={jest.fn()} forceOpen={true} />);
    expect(screen.getByText(/Find Flexcars near you/i)).toBeInTheDocument();
  });


it("shows error for invalid ZIP", async () => {
  window.localStorage.setItem("user_zip", "90001");
  render(<ZipSearch onSearch={jest.fn()} forceOpen={true} />);
  fireEvent.change(screen.getByPlaceholderText(/Enter ZIP code/i), { target: { value: "123" } });
  fireEvent.submit(screen.getByPlaceholderText(/Enter ZIP code/i).closest("form")!);
  fireEvent.click(screen.getByTestId("update-zip"));
  expect(await screen.findByText(/Please enter a valid 5-digit ZIP code/i)).toBeInTheDocument();
  window.localStorage.clear();
});
  it("clears error when typing", () => {
    render(<ZipSearch onSearch={jest.fn()} forceOpen={true} />);
    fireEvent.change(screen.getByPlaceholderText(/Enter ZIP code/i), { target: { value: "123" } });
    fireEvent.click(screen.getByText(/Update/i));
    fireEvent.change(screen.getByPlaceholderText(/Enter ZIP code/i), { target: { value: "1234" } });
    expect(screen.queryByText(/Please enter a valid 5-digit ZIP code/i)).not.toBeInTheDocument();
  });

  it("calls onSearch with valid ZIP", () => {
    const onSearch = jest.fn();
    render(<ZipSearch onSearch={onSearch} forceOpen={true} />);
    fireEvent.change(screen.getByPlaceholderText(/Enter ZIP code/i), { target: { value: "12345" } });
    fireEvent.click(screen.getByText(/Update/i));
    expect(onSearch).toHaveBeenCalledWith("12345");
  });
});