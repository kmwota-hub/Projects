import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import About from "./pages/About";
import Academics from "./pages/Academics";
import Activities from "./pages/Activities";
import SchoolLife from "./pages/SchoolLife";
import Admissions from "./pages/Admissions";
import Contact from "./pages/Contact";
import "./styles.css";

function NotFound() {
  return (
    <div className="container not-found">
      <h1>Page not found</h1>
      <p>The page you are looking for may have moved.</p>
      <a className="button button-primary" href="/">
        Return home
      </a>
    </div>
  );
}
export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="academics" element={<Academics />} />
          <Route path="activities" element={<Activities />} />
          <Route path="school-life" element={<SchoolLife />} />
          <Route path="admissions" element={<Admissions />} />
          <Route path="contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
