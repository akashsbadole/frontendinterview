import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, test } from "vitest";
import { Counter } from "./Counter";

test("increments, decrements, and resets the counter", async () => {
  const user = userEvent.setup();
  render(<Counter />);

  await user.click(screen.getByRole("button", { name: "Increase" }));
  expect(screen.getByTestId("count")).toHaveTextContent("1");

  await user.click(screen.getByRole("button", { name: "Decrease" }));
  expect(screen.getByTestId("count")).toHaveTextContent("0");

  await user.click(screen.getByRole("button", { name: "Increase" }));
  await user.click(screen.getByRole("button", { name: "Reset" }));
  expect(screen.getByTestId("count")).toHaveTextContent("0");
});
