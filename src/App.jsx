// App.jsx
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Details from "./components/Details";
import Form from "./components/Form";
import DeletePopup from "./components/DeletePopup";

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Details />} />
        <Route path="/form" element={<Form />} />
      </Routes>
    </Router>
  );
};

export default App;
