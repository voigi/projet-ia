import React from "react";
import Header from "../components/Header";
import Bio from "../components/Bio";
import ProjectList from "../components/ProjectList";
import Contact from "../components/Contact";
import Footer from "../components/Footer";
import "../pages/Homepage.css";


function Homepage() {
  return (
    <>
      <Header />
      <Bio />
      <ProjectList />
      <Contact />
      <Footer />
    </>
  );
}

export default Homepage;