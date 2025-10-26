import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { ImageKitProvider } from "@imagekit/react";

import "./index.css";
import App from "./App.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <ImageKitProvider urlEndpoint="https://ik.imagekit.io/codeitlive">
      <App />
    </ImageKitProvider>
  </StrictMode>
);
