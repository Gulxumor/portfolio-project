import ReactTyped from "react-typed";
import { useTranslation } from "react-i18next";
import logo from "../../../assets/images/logo.png";
import { styles } from "../../../utils/tailwind_variables";

const Hero = () => {
  const { t, i18n } = useTranslation();
  const isArabic = i18n.language === "ar";

  return (
    <section dir={isArabic ? "rtl" : "ltr"} id="home" className={`w-4/5 mx-auto h-fit ${styles.flex} py-20`}>
      <div className={`overflow-x-hidden ${styles.flex}`}>
        <div className="mt-10 flex-1">
          <h1 className="text-sm text-kulrang_text">{t("hero.hello")}</h1>
          <h1 className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl my-2 font-gagalin leading-tight">
            <span className="block">{t("erkinjonova")}</span>
            <span className="text-orange block">{t("gulxumor")}</span>
          </h1>
          <div
           
            className="h-3 sm:h-8 md:h-10 lg:h-10 lg:text-3xl md:text-3xl text-base text-orange font-medium"
          >
            <ReactTyped
              key={i18n.language}
              loop
              backSpeed={30}
              typeSpeed={100}
              showCursor={true}
              strings={[
                t("hero.developer"),
                t("hero.photographer"),
                t("hero.copywriter"),
                t("hero.translator"),
              ]}
            />
          </div>
          <p className="text-kulrang_text pt-5 text-[10px] md:text-base lg:text-base">
            {t("hero.job_desc")}
          </p>
        </div>
        <div className="visible flex-1">
          <img src={logo} alt="logo" className="rounded-full mx-auto" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
