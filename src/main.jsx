document.body.style.margin = "0";
document.body.style.padding = "0";
document.body.style.backgroundColor = " #d5d9d9";

import { createRoot } from "react-dom/client";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Category from "./components/Category";
import Footer from "./components/Footer";

createRoot(document.getElementById("root")).render(
    <>
        <Navbar />
        <Hero />
        <Category />
        <Footer />
    </>
);