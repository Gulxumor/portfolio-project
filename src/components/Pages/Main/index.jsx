import { useEffect } from "react";
import { styles } from "../../../utils/tailwind_variables";
import LanguageSwitcher from "../../LanguageSwitcher.js";
import TextSpan from "./TextSpan.js";
import ParticlesBg from "./particlesBg.js";
import { useTranslation } from "react-i18next";

const Main = () => {
  const { t, i18n } = useTranslation();
  let isArabic = i18n.language === "ar";

  useEffect(() => {
    if (localStorage.getItem("locale")) {
      localStorage.setItem("locale", "uz");
    }
  }, []);
  const whoText = t("who", "WHO'S").toUpperCase();
  const gulxumorText = t("name", "Gulxumor ?").toUpperCase();
  const who = isArabic ? whoText.split(" ") : Array.from(whoText);
  const gulxumor = isArabic
    ? gulxumorText.split(" ")
    : Array.from(gulxumorText);
  return (
    <section className="relative bg-white select-none">
      <LanguageSwitcher />
      <ParticlesBg />
      <div className="w-full h-screen overflow-x-hidden bg-fixed" id="main">
        <div className="m-auto w-fit mt-48">
          <h1
            // dir={isArabic ? "rtl" : "ltr"}
            className={`${styles.mainLetter} m-auto w-fit main_text`}
          >
            {who.map((letter, index) => (
              <TextSpan key={index}>
                {letter === " "
                  ? "\u00A0"
                  : isArabic
                  ? `${letter}\u00A0`
                  : letter}
              </TextSpan>
            ))}
          </h1>
          <div className={`${styles.mainLetter} uppercase main_text`}>
            {gulxumor.map((letter, index) => (
              <TextSpan key={index}>
                {letter === " "
                  ? "\u00A0"
                  : isArabic
                  ? `${letter}\u00A0`
                  : letter}
              </TextSpan>
            ))}
          </div>
        </div>

        <a
          href="#home"
          className={`flex justify-center border-4 border-orange rounded-full w-10 h-16 absolute bottom-16 right-[50%] `}
        >
          <div className="w-2 h-2 bg-orange rounded-full animate-bounce mt-2 " />
        </a>
      </div>
    </section>
  );
};

export default Main;
