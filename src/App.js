import { BrowserRouter, Routes, Route } from "react-router-dom";
import BlogList from "./BlogList";
import BlogDetail from "./BlogDetail";
import './App.css';

function App() {
  return (
    <BrowserRouter>
      <div className="container">
        <Routes>
          <Route path="/" element={<BlogList />} />
          <Route path="/blog/:id" element={<BlogDetail />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
