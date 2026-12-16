import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App.jsx";
import "./index.css";
import "./bold.css";
import "./twist.css";
import "./polish.css";
import "./offer.css";
import "./theme.css";
import "./nav.css";
import "./about.css";
import "./hero.css";
import "./work.css";
import "./studio.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
);
