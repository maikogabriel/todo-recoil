import React from "react";
import ReactDOM from "react-dom/client";
import { RecoilRoot } from "recoil";
import App from "./App";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    {/* RecoilRoot é o provedor global de estado */}
    <RecoilRoot>
      <App />
    </RecoilRoot>
  </React.StrictMode>
);
