import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Quiz from "./pages/Quiz";
import Practice from "./pages/Practice";
import Flashcards from "./pages/Flashcards";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import BackToTop from "./components/BackToTop";
import Privacy from "./pages/Privacy";


function App() {
  return (
    <BrowserRouter>
      <Navbar/>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/quiz" element={<Quiz />} />
        <Route path="/practice" element={<Practice />} />
        <Route path="/flashcards" element={<Flashcards />} />
        <Route path="/privacy" element={<Privacy />} />

        <Route path="/about" element={<Home />} />
<Route path="/contact" element={<Home />} />
      </Routes>
           <BackToTop />
            <Footer />
    </BrowserRouter>
  );
}

export default App;