// App.jsx
import { Routes, Route, Link } from "react-router";
import About from "./routes/About";
import Contact from "./routes/Contact";
import Woods from "./routes/woods/pages";
import Home from "./routes/Home";
import Header from "./components/compound/Header";
import Footer from "./components/compound/Footer";
import Cms from "./routes/cms";
import Login from "./routes/login";

function App() {
  return (
    <>
      <Header />
      <hr />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/woods" element={<Woods />} />
        {/* <Route path="/about" element={<Aboutus />} /> */}
          <Route path="/cms" element={<Cms />} />
            <Route path="login" element={<Login />} />
      </Routes>
      <Footer />
    </>
  );
}


export default App;
