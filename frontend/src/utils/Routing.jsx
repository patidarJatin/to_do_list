import React from "react";
import { Route, Routes } from "react-router-dom";
import Home from "../Pages/Home";
import ActiveTodos from "../Pages/ActiveTodos";
import CompletedTodos from "../Pages/CompletedTodos";
import About from "../Pages/About";

const Routing = () => {
  return (
    <div>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/active" element={<ActiveTodos />} />
        <Route path="/completed" element={<CompletedTodos />} />
        <Route path="/About" element={<About />} />
      </Routes>
    </div>
  );
};

export default Routing;
