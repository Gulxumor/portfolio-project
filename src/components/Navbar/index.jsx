import { useState, useEffect } from "react";
import { BsMenuButton } from "react-icons/bs";
import { useNavbar } from "../../utils/socials";
import logo from "../../assets/images/logo.png";
import { styles } from "../../utils/tailwind_variables";
import { useTranslation } from "react-i18next";

const Navbar = () => {
  const { i18n } = useTranslation();
  const isArabic = i18n.language === "ar";
  const { nav_icons } = useNavbar();
  const [openLinks, setOpenLinks] = useState(false);
  const [activeHref, setActiveHref] = useState(""); // faol linkni saqlaydi

  const toggleNavbar = () => {
    setOpenLinks(!openLinks);
  };

  // Sahifa aylantirilganda (scroll) qaysi bo'limda turganini avtomatik aniqlash:
  useEffect(() => {
    const links = nav_icons();
    const sections = links
      .map(({ href }) => document.querySelector(href))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveHref(`#${entry.target.id}`);
          }
        });
      },
      { rootMargin: "-40% 0px -50% 0px" }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, [nav_icons]);

  // ! HiddenLinks (Telefon menyusi)
  const HiddenLinks = () => {
    return (
      <ul
        dir={isArabic ? "rlt" : "ltr"}
        className={`h-[60px] gap-2 md:gap-7 ${styles.flex} ${
          openLinks !== true ? "hidden" : "visible"
        }`}
      >
        {nav_icons().map(
          ({ href, text }, index) =>
            index > 0 && (
              <li key={index}>
                <a
                  href={href}
                  onClick={() => {
                    setActiveHref(href);
                    // setOpenLinks(false); // bosgandan keyin menyu yopilishi uchun (xohlasangiz olib tashlang)
                  }}
                  className={`${
                    styles.nav_icons_media
                  } md:text-3xl transition-colors duration-200 ${
                    activeHref === href
                      ? "!text-orange underline underline-offset-4"
                      : ""
                  } `}
                >
                  {text}
                </a>
              </li>
            )
        )}
      </ul>
    );
  };

  return (
    <nav className="shadow-md h-20 sticky bg-white top-0 z-50 nav__wrapper hidden">
      <div
        className={`max-w-screen-x my-0 mx-auto px-20 ${styles.flex} justify-between navbar__innerWrapper--px`}
      >
        {/*//! Logo and hiddenLinks is wrapped here */}
        <div className="flex items-center justify-between">
          <a
            href="#home"
            onClick={() => setActiveHref("#home")}
            className={openLinks === true ? "hidden" : "visible"}
          >
            <img
              src={logo}
              alt="nav__logo"
              className="w-20 h-[75px] my-auto rounded-full navbar__logo"
            />
          </a>

          {/*//! it will work when button clicks */}
          <HiddenLinks />
        </div>

        <div className="flex gap-8 text-sm items-center navitemswrapper">
          <button
            className="navbar__hamburger cursor-pointer active:scale-95 hidden"
            onClick={toggleNavbar}
          >
            <BsMenuButton
              className="w-8 h-8 active:w-6 active:h-6"
              color="orange"
            />
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
