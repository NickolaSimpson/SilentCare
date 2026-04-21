import React from "react";
import { Toaster } from "react-hot-toast";
import ReactDOM from "react-dom/client";
import App from "./App.js";
import "./index.css";
<Toaster
  position="top-right"
  toastOptions={{
    duration: 7000,
    style: {
      maxWidth: "380px",
    },
  }}
/>;

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
