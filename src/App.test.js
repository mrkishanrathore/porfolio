import React from "react";
import ReactDOM from "react-dom";
import App from "./App";

Object.defineProperty(window, "matchMedia", {
  writable: true,
  // A plain function, because Create React App resets jest.fn() mocks
  // before each test, which left matchMedia returning undefined.
  value: query => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: () => {}, // Deprecated
    removeListener: () => {}, // Deprecated
    addEventListener: () => {},
    removeEventListener: () => {},
    dispatchEvent: () => false
  })
});

it("renders without crashing", () => {
  const div = document.createElement("div");
  ReactDOM.render(<App />, div);
  ReactDOM.unmountComponentAtNode(div);
});
