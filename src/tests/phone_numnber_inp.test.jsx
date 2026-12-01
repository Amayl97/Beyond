import { describe, test, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import Phone_number_input from "../components/Phone_number_input";

// testing of phone number input component
describe("Phone Number Input Component", () => {
  // test # 1
  test("displays an error when the phone number is empty", async () => {
    const user = userEvent.setup();
    const mockOnLogin = vi.fn();

    render(<Phone_number_input onLogin={mockOnLogin} />);
    const loginButton = screen.getByRole("button", {
      name: /login/i,
    });

    await user.click(loginButton);

    expect(screen.getByText("Enter a valid number!")).toBeInTheDocument();

    expect(mockOnLogin).not.toHaveBeenCalled();
  });
  // test # 2
  test("displays an error when the phone number is shorter than 10 digits", async () => {
    const user = userEvent.setup();
    const mockOnLogin = vi.fn();

    render(<Phone_number_input onLogin={mockOnLogin} />);

    const phoneInput = screen.getByPlaceholderText("3001234567");

    await user.type(phoneInput, "123456789");

    await user.click(screen.getByRole("button", { name: /login/i }));

    expect(screen.getByText("Enter a valid number!")).toBeInTheDocument();

    expect(mockOnLogin).not.toHaveBeenCalled();
  });
  // test # 3
  test("does not allow more than 10 digits", async () => {
    const user = userEvent.setup();

    render(<Phone_number_input onLogin={vi.fn()} />);

    const phoneInput = screen.getByPlaceholderText("3001234567");

    await user.type(phoneInput, "12345678901");

    expect(phoneInput).toHaveValue("1234567890");
  });
  // test # 4
  test("allows only numeric characters in the phone number", async () => {
    const user = userEvent.setup();

    render(<Phone_number_input onLogin={vi.fn()} />);

    const phoneInput = screen.getByPlaceholderText("3001234567");

    await user.type(phoneInput, "abc12345xyz");

    expect(phoneInput).toHaveValue("12345");
  });
  // test # 5
  test("calls onLogin when a valid phone number is submitted", async () => {
    const user = userEvent.setup();
    const mockOnLogin = vi.fn();

    render(<Phone_number_input onLogin={mockOnLogin} />);

    const phoneInput = screen.getByPlaceholderText("3001234567");

    await user.type(phoneInput, "3001234567");

    await user.click(screen.getByRole("button", { name: /login/i }));

    expect(mockOnLogin).toHaveBeenCalledTimes(1);
  });
  // test # 6
  test("allows the user to select a different country code", async () => {
    const user = userEvent.setup();

    render(<Phone_number_input onLogin={vi.fn()} />);

    const countrySelect = screen.getByRole("combobox");

    await user.selectOptions(countrySelect, "+1");

    expect(countrySelect).toHaveValue("+1");
  });
  // test # 7
  test("clears the error message when the user edits the phone number", async () => {
    const user = userEvent.setup();

    render(<Phone_number_input onLogin={vi.fn()} />);

    const phoneInput = screen.getByPlaceholderText("3001234567");

    await user.click(screen.getByRole("button", { name: /login/i }));

    expect(screen.getByText("Enter a valid number!")).toBeInTheDocument();

    await user.type(phoneInput, "3");

    expect(screen.queryByText("Enter a valid number!")).not.toBeInTheDocument();
  });
});
