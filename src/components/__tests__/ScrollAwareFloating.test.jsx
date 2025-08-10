import React from "react";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import "@testing-library/jest-dom";
import ScrollAwareFloating from "../ScrollAwareFloating";

// Mock the custom hooks
jest.mock("../../hooks/useScrollAwareFloating", () => ({
  useScrollAwareFloating: jest.fn(),
}));

jest.mock("../../hooks/useFloatingPortal", () => ({
  useFloatingPortal: jest.fn(),
}));

import { useScrollAwareFloating } from "../../hooks/useScrollAwareFloating";
import { useFloatingPortal } from "../../hooks/useFloatingPortal";

describe("ScrollAwareFloating", () => {
  const mockUseScrollAwareFloating = useScrollAwareFloating;
  const mockUseFloatingPortal = useFloatingPortal;

  beforeEach(() => {
    mockUseScrollAwareFloating.mockClear();
    mockUseFloatingPortal.mockClear();

    // 默认返回值
    mockUseScrollAwareFloating.mockReturnValue({
      isVisible: true,
      isAnimating: false,
    });

    mockUseFloatingPortal.mockReturnValue({
      container: null,
    });
  });

  it("renders children correctly", () => {
    render(
      <ScrollAwareFloating>
        <button>Test Button</button>
      </ScrollAwareFloating>
    );

    expect(
      screen.getByRole("button", { name: "Test Button" })
    ).toBeInTheDocument();
  });

  it("applies correct CSS classes based on visibility state", () => {
    const { rerender } = render(
      <ScrollAwareFloating>
        <div>Test Content</div>
      </ScrollAwareFloating>
    );

    const container = screen.getByText("Test Content").parentElement;
    expect(container).toHaveClass("scroll-aware-floating", "visible");
    expect(container).not.toHaveClass("hidden", "animating");

    // Test hidden state
    mockUseScrollAwareFloating.mockReturnValue({
      isVisible: false,
      isAnimating: true,
    });

    rerender(
      <ScrollAwareFloating>
        <div>Test Content</div>
      </ScrollAwareFloating>
    );

    expect(container).toHaveClass(
      "scroll-aware-floating",
      "hidden",
      "animating"
    );
    expect(container).not.toHaveClass("visible");
  });

  it("applies position classes correctly", () => {
    const { rerender } = render(
      <ScrollAwareFloating position="bottom-left">
        <div>Test Content</div>
      </ScrollAwareFloating>
    );

    const container = screen.getByText("Test Content").parentElement;
    expect(container).toHaveClass("position-bottom-left");

    // Test different position
    rerender(
      <ScrollAwareFloating position="top-center">
        <div>Test Content</div>
      </ScrollAwareFloating>
    );

    expect(container).toHaveClass("position-top-center");
  });

  it("passes scroll props to the hook", () => {
    render(
      <ScrollAwareFloating
        hideDelay={2000}
        scrollThreshold={10}
        direction="down"
        enabled={false}
      >
        <div>Test Content</div>
      </ScrollAwareFloating>
    );

    expect(mockUseScrollAwareFloating).toHaveBeenCalledWith({
      hideDelay: 2000,
      scrollThreshold: 10,
      direction: "down",
      enabled: false,
    });
  });

  it("applies custom styles and props", () => {
    render(
      <ScrollAwareFloating
        style={{ backgroundColor: "red" }}
        data-testid="custom-element"
        role="banner"
        aria-label="Custom floating element"
      >
        <div>Test Content</div>
      </ScrollAwareFloating>
    );

    const container = screen.getByTestId("custom-element");
    expect(container).toHaveStyle({ backgroundColor: "red" });
    expect(container).toHaveAttribute("role", "banner");
    expect(container).toHaveAttribute("aria-label", "Custom floating element");
  });

  it("applies aria-hidden attribute based on visibility", () => {
    mockUseScrollAwareFloating.mockReturnValue({
      isVisible: false,
      isAnimating: false,
    });

    render(
      <ScrollAwareFloating>
        <div>Test Content</div>
      </ScrollAwareFloating>
    );

    const container = screen.getByText("Test Content").parentElement;
    expect(container).toHaveAttribute("aria-hidden", "true");
  });

  it("merges custom className with default classes", () => {
    render(
      <ScrollAwareFloating className="custom-class another-class">
        <div>Test Content</div>
      </ScrollAwareFloating>
    );

    const container = screen.getByText("Test Content").parentElement;
    expect(container).toHaveClass(
      "scroll-aware-floating",
      "visible",
      "custom-class",
      "another-class"
    );
  });

  it("calls useFloatingPortal with correct parameters", () => {
    render(
      <ScrollAwareFloating containerId="custom-portal" usePortal={true}>
        <div>Test Content</div>
      </ScrollAwareFloating>
    );

    expect(mockUseFloatingPortal).toHaveBeenCalledWith("custom-portal", true);
  });

  it("renders without portal when usePortal is false", () => {
    mockUseFloatingPortal.mockReturnValue({
      container: null,
    });

    render(
      <ScrollAwareFloating usePortal={false}>
        <div>Test Content</div>
      </ScrollAwareFloating>
    );

    const container = screen.getByText("Test Content").parentElement;
    expect(container).toBeInTheDocument();
    expect(container.closest("[data-testid]")).toBeNull(); // 不在portal中
  });

  it("applies pointer-events style based on visibility", () => {
    // Visible state
    mockUseScrollAwareFloating.mockReturnValue({
      isVisible: true,
      isAnimating: false,
    });

    const { rerender } = render(
      <ScrollAwareFloating>
        <div>Test Content</div>
      </ScrollAwareFloating>
    );

    let container = screen.getByText("Test Content").parentElement;
    expect(container).toHaveStyle({ pointerEvents: "auto" });

    // Hidden state
    mockUseScrollAwareFloating.mockReturnValue({
      isVisible: false,
      isAnimating: false,
    });

    rerender(
      <ScrollAwareFloating>
        <div>Test Content</div>
      </ScrollAwareFloating>
    );

    container = screen.getByText("Test Content").parentElement;
    expect(container).toHaveStyle({ pointerEvents: "none" });
  });

  it("uses default values correctly", () => {
    render(
      <ScrollAwareFloating>
        <div>Test Content</div>
      </ScrollAwareFloating>
    );

    expect(mockUseScrollAwareFloating).toHaveBeenCalledWith({
      hideDelay: 1000,
      scrollThreshold: 5,
      direction: "both",
      enabled: true,
    });

    expect(mockUseFloatingPortal).toHaveBeenCalledWith(
      "floating-components-root",
      true
    );
  });
});
