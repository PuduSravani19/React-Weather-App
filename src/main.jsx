

import React from "react";
import ReactDOM from "react-dom/client";
import Weather from "./Components/Weather";


import { BrowserRouter } from "react-router-dom";

ReactDOM.createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    
    <Weather />
  </BrowserRouter>
);
