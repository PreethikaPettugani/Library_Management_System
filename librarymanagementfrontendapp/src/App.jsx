import { BrowserRouter, Routes, Route } from "react-router-dom";
import NavBar from "./common/NavBar";
import Home from "./Home";
import Author from "./Author";
import Book from "./Book";
import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <NavBar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/home" element={<Home />} />
        <Route path="/author" element={<Author />} />
        <Route path="/book" element={<Book />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;



