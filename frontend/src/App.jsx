import { BrowserRouter, Route, Routes } from "react-router-dom";
import Footer from "./components/layout/Footer.jsx";
import Navbar from "./components/layout/Navbar.jsx";
import HomePage from "./pages/HomePage.jsx";
import ItemDetailPage from "./pages/ItemDetailPage.jsx";
import PostItemPage from "./pages/PostItemPage.jsx";

function NotFoundPage() {
  return (
    <main className="page-shell not-found">
      <p className="eyebrow">404 · Not found</p>
      <h1>This page has gone missing.</h1>
      <a className="button button-dark" href="/">
        Return to the item board
      </a>
    </main>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <div className="app">
        <Navbar />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/post" element={<PostItemPage />} />
          <Route path="/items/:id" element={<ItemDetailPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
        <Footer />
      </div>
    </BrowserRouter>
  );
}
