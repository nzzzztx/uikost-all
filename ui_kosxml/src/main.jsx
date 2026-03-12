import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";

import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";

import "./index.css";
import "../src/assets/css/css/theme.css";
import "../src/assets/css/css/room.css";
import "../src/assets/css/css/testimoni.css";
import "../src/assets/css/css/faq.css";
import "../src/assets/css/css/cta.css";
import "../src/assets/css/css/footer.css";
import "../src/assets/css/css/rental.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <App />
  </BrowserRouter>
);
