import React from "react";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import MockInterview from "../pages/MockInterview.jsx";

describe("MockInterview real metadata", () => {
  it("renders without crashing when statement is missing in metadata", () => {
    localStorage.clear();
    expect(() =>
      render(
        <MemoryRouter>
          <MockInterview />
        </MemoryRouter>
      )
    ).not.toThrow();
    expect(screen.getByRole("button", { name: /start session/i })).toBeInTheDocument();
  });
});
