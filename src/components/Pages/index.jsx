import Main from "./Main";
import "../../root/i18n";
import Hero from "./Hero";
import About from "./About";
import Footer from "./Footer";
import Skills from "./Skills";
import Navbar from "../Navbar";
import Sidebar from "../Sidebar";
import Contact from "./Contact";
import Portfolio from "./Portfolio";
// import Technology from "./Technology";
import Experiences from "./Experiences";
// import EducationSkills from "./Education_Skills";
import { BsFillArrowUpCircleFill } from "react-icons/bs";
import { useState, useEffect } from "react"; // 1. Hooklarni import qilamiz

const Pages = () => {
  // 2. Skroll holatini kuzatish uchun state
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      // Sahifa 300px dan ko'proq pastga tushsa, tugma ko'rinadi (Main/Hero qismida yo'qoladi)
      if (window.scrollY > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener("scroll", toggleVisibility);
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  return (
    <div>
      <Sidebar />

      <div className="bg-kulrang ml-20 pages">
        <Main />
        <Navbar />
        <Hero />
        <About />
        <Skills />
        <Experiences />
        <Portfolio />
        <Contact />
        <Footer />

        {/* 3. Faqat pastga tushgandagina shart bajarilib ko'rinadi */}
        {isVisible && (
          <a href="#main" className="fixed bottom-6 right-6">
            <BsFillArrowUpCircleFill
              className={`text-slate-500 w-10 h-10 hover:text-orange md:mb-8 md:p-0`}
            />
          </a>
        )}

        {/* <Technology />
        <EducationSkills /> */}
      </div>
    </div>
  );
};

export default Pages;
