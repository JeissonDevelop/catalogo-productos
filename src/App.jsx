import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./views/Home";
import ProductsPage from "./views/ProductsPage";
import HelpPage from "./views/HelpPage";
import FAQ from "./views/FAQ";
import Reference from "./views/Reference";
import NotFound from "./views/NotFound";
import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-background text-foreground">
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/products/:id?" element={<ProductsPage />} />
            <Route path="/help" element={<HelpPage />}>
              <Route path="faq" element={<FAQ />} />
              <Route path="reference" element={<Reference />} />
            </Route>
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;
