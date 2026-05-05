import React from "react";
import { render, screen, fireEvent, waitFor, act } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { vi } from "vitest";
import axios from "../api/axios";

vi.mock("../api/axios", () => ({
  default: {
    get: vi.fn(),
  },
}));

vi.mock("../data/leetcodeProblems.meta", () => ({
  default: [
    {
      slug: "two-sum",
      title: "Two Sum",
      difficulty: "Easy",
      statement: "Find two numbers that add up to target.",
      topics: ["Array", "Hash Table"],
    },
    {
      slug: "valid-parentheses",
      title: "Valid Parentheses",
      difficulty: "Easy",
      statement: "Validate if brackets are correctly matched.",
      topics: ["Stack", "String"],
    },
    {
      slug: "binary-tree-level-order-traversal",
      title: "Binary Tree Level Order Traversal",
      difficulty: "Medium",
      statement: "Return level order traversal of a binary tree.",
      topics: ["Tree", "BFS"],
    },
  ],
}));

import MockInterview from "../pages/MockInterview.jsx";

const setup = () =>
  render(
    <MemoryRouter>
      <MockInterview />
    </MemoryRouter>
  );

describe("MockInterview options", () => {
  beforeEach(() => {
    localStorage.clear();
    localStorage.setItem("user", JSON.stringify({ id: "u1" }));
    vi.clearAllMocks();
  });

  it.each([
    ["60 min", "3600", "1:00:00"],
  ])("timebox option %s starts session with timer %s", async (_label, value, expectedTime) => {
    setup();

    const select = screen.getByRole("combobox");
    fireEvent.change(select, { target: { value } });
    expect(select).toHaveValue(value);

    fireEvent.click(screen.getByRole("button", { name: /start session/i }));

    expect(screen.getByText(expectedTime)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /finish session/i })).toBeInTheDocument();
    expect(localStorage.getItem("mockInterview:start")).toBeTruthy();
    expect(localStorage.getItem("mockInterview:duration")).toBe(value);
  });

  it("finish session option shows summary modal", async () => {
    axios.get.mockResolvedValueOnce({});
    setup();

    fireEvent.click(screen.getByRole("button", { name: /start session/i }));
    fireEvent.click(screen.getByRole("button", { name: /finish session/i }));

    await waitFor(() => {
      expect(axios.get).toHaveBeenCalledWith("/api/stats/summary/u1");
      expect(screen.getByRole("heading", { name: /session summary/i })).toBeInTheDocument();
      expect(screen.getByText(/Solved:/i)).toBeInTheDocument();
      expect(screen.getByText(/Points earned:/i)).toBeInTheDocument();
    });
  });

  it("expired session option shows view summary and close works", async () => {
    vi.useFakeTimers();
    axios.get.mockResolvedValueOnce({});
    const now = Date.now();

    localStorage.setItem("mockInterview:start", String(now));
    localStorage.setItem("mockInterview:duration", "1");

    setup();

    act(() => {
      vi.advanceTimersByTime(1100);
    });
    vi.useRealTimers();

    expect(screen.getByText("Session Ended")).toBeInTheDocument();
    expect(localStorage.getItem("mockInterview:start")).toBeNull();
    expect(localStorage.getItem("mockInterview:duration")).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: /view summary/i }));

    await waitFor(() => {
      expect(screen.getByRole("heading", { name: /session summary/i })).toBeInTheDocument();
    });

    fireEvent.click(screen.getByRole("button", { name: /close/i }));
    await waitFor(() => {
      expect(
        screen.queryByRole("heading", { name: /session summary/i })
      ).not.toBeInTheDocument();
    });
  });

  it("restores active session from localStorage with remaining time", () => {
    vi.useFakeTimers();
    const now = Date.now();
    localStorage.setItem("mockInterview:start", String(now - 10_000));
    localStorage.setItem("mockInterview:duration", "60");

    setup();
    vi.useRealTimers();

    expect(screen.getByRole("button", { name: /finish session/i })).toBeInTheDocument();
    expect(screen.getByText("0:00:50")).toBeInTheDocument();
  });

  it("finish session still shows summary when stats API fails", async () => {
    axios.get.mockRejectedValueOnce(new Error("network"));
    setup();

    fireEvent.click(screen.getByRole("button", { name: /start session/i }));
    fireEvent.click(screen.getByRole("button", { name: /finish session/i }));

    await waitFor(() => {
      expect(screen.getByRole("heading", { name: /session summary/i })).toBeInTheDocument();
      expect(screen.getByText(/Solved:/i)).toBeInTheDocument();
    });
    expect(localStorage.getItem("mockInterview:start")).toBeNull();
    expect(localStorage.getItem("mockInterview:duration")).toBeNull();
  });

  it("summary modal closes on backdrop click", async () => {
    axios.get.mockResolvedValueOnce({});
    const { container } = setup();

    fireEvent.click(screen.getByRole("button", { name: /start session/i }));
    fireEvent.click(screen.getByRole("button", { name: /finish session/i }));

    await waitFor(() => {
      expect(screen.getByRole("heading", { name: /session summary/i })).toBeInTheDocument();
    });

    const modalBackdrop = container.querySelector(".mock-interview-modal");
    expect(modalBackdrop).toBeTruthy();
    fireEvent.click(modalBackdrop);

    await waitFor(() => {
      expect(
        screen.queryByRole("heading", { name: /session summary/i })
      ).not.toBeInTheDocument();
    });
  });

  it("start problem option renders three links to mock test routes", () => {
    setup();

    const links = screen.getAllByRole("link", { name: /start problem/i });
    expect(links).toHaveLength(3);
    links.forEach((link) => {
      expect(link.getAttribute("href")).toMatch(/^\/mock-tests\/.+/);
    });
  });
});
