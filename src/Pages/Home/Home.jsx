import React from "react";
import { motion } from "framer-motion";
import Hero from "../../Components/Hero";
import Navbar from "../../Components/Navbar";
import About from "../../Components/About";
import Projects from "../../Components/Projects";
import Skills from "../../Components/Skills";
import Contact from "../../Components/Contact";
import Footer from "../../Components/Footer";

export default function Home() {
    return (
        <>
            <Navbar/>
            <Hero />
            <About />
            <Projects />
            <Skills />
            <Contact />
            <Footer/>
            
            
        </>
    
    )
};
