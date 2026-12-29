import React from "react";
import * as u from "react/jsx-runtime";
import * as ReactDOMClient from "react-dom/client";
import "./design/site.css";
import "./design/home.css";
import { App } from "./site/Site";

ReactDOMClient.createRoot(document.getElementById("root")).render(
  u.jsx(React.StrictMode, {
    children: u.jsx(App, {}),
  }),
);
