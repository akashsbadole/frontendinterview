import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, test } from "vitest";
import { TodoApp } from "./TodoApp";

test("adds, completes, and deletes a todo", async () => {
  const user = userEvent.setup();
  render(<TodoApp />);

  await user.type(screen.getByLabelText("Todo"), "Review pull request");
  await user.click(screen.getByRole("button", { name: "Add" }));
  expect(screen.getByText("Review pull request")).toBeInTheDocument();

  await user.click(screen.getByRole("checkbox", { name: "Complete Review pull request" }));
  await user.click(screen.getByRole("button", { name: "Delete" }));
  expect(screen.queryByText("Review pull request")).not.toBeInTheDocument();
});
