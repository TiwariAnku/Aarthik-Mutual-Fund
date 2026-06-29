import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./pages/home";
import Courses from "./pages/Courses";
import Varsity from "./pages/Varsity";
import MyLearning from "./pages/Learning";

function App() {
  return (
    <Router>
      <Header />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/courses" element={<Courses />} />
        <Route path="/varsity" element={<Varsity />} />
        <Route path="/dashboard" element={<MyLearning />} />
      </Routes>

      <Footer />
    </Router>
  );
}

export default App;