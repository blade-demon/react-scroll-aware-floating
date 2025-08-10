import '@testing-library/jest-dom';

// Mock window.scrollY and window.scrollTo
Object.defineProperty(window, 'scrollY', {
  value: 0,
  writable: true
});

Object.defineProperty(window, 'scrollTo', {
  value: jest.fn(),
  writable: true
});

// Mock requestAnimationFrame
global.requestAnimationFrame = (callback) => setTimeout(callback, 0);

// Mock ResizeObserver
global.ResizeObserver = class ResizeObserver {
  constructor(callback) {
    this.callback = callback;
  }
  observe() {}
  unobserve() {}
  disconnect() {}
}; 