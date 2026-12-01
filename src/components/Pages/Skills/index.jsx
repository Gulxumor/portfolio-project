import "./style.css";
import Marquee from "react-fast-marquee";
import { useTranslation } from "react-i18next";
import { education } from "../../../utils/educations";
import { styles } from "../../../utils/tailwind_variables";

const Skills = () => {
  const { t } = useTranslation();

  return (
    <section id="skills" className={`h-fit mt-10 scroll-mt-20 ${styles.flex}`}>
      <div className="flex flex-col w-[80%] gap-0 m-auto overflow-hidden text-left">
        <span className="relative flex h-8 mb-8 md:mb-20">
          <span className="animate-pulse absolute w-8 inline-flex h-full rounded-full bg-orange opacity-75"></span>
          <p className="text-4xl ml-3 mt-1 w-full font-medium font-gagalin">
            {t("navbar.skills")}
          </p>
        </span>
        <div className="border-x-4 border-orange pb-5 relative skills__marqueWrapper--py select-none">
          {/* 1-Marquee (O'ngga harakatlanuvchi) */}

          <div className="relative w-full overflow-hidden pt-2">
            <hr className="border-0 bg-orange h-[2px] w-full top-3 left-0 z-0 pointer-events-none" />
            <Marquee
              className="relative z-10"
              autoFill={true}
              pauseOnHover
              direction="right"
            >
              {education.map(
                ({ icon, name, color, width, url, link }, index) => (
                  <div
                    key={index}
                    className="flex relative flex-col items-center pt-3"
                  >
                    {/* Qistirgich (Clothespin) */}
                    <div className="absolute -top-0 left-1/2 -translate-x-1/2 w-3.5 h-7 bg-orange rounded-sm z-20 shadow-md border border-white/30"></div>

                    {/* Kartochka */}
                    <div
                      className="w-20 md:w-40 lg:w-40 p-2 rounded-lg mr-5 my-1.5 move skills--card--width shadow-md"
                      style={{ background: color }}
                    >
                      <div
                        className={`text-4xl text-white mb-3 m-auto pt-2 ${styles.flex}`}
                      >
                        {icon ? (
                          icon
                        ) : (
                          <img
                            src={url}
                            alt="logo"
                            className="w-[36px] h-[36px]"
                          />
                        )}
                      </div>

                      <a
                        href={link}
                        rel="noreferrer"
                        target="_blank"
                        className="mb-2 text-2xl font-semibold tracking-tight text-white text-center block"
                        style={{ fontSize: width ? width : undefined }}
                      >
                        <h1 className="text-xs md:text-2xl">{name}</h1>
                      </a>
                    </div>
                  </div>
                )
              )}
            </Marquee>
          </div>
          {/* 2-Marquee (Chapga harakatlanuvchi) */}

          <div className="relative w-full overflow-hidden mt-6 md:mt-10 lg:mt-10">
            <hr className="border-0 bg-orange h-[2px] w-full top-3 left-0 z-0 pointer-events-none" />
            <Marquee
              className="relative z-10"
              autoFill={true}
              pauseOnHover
              direction="left"
            >
              {education.map(
                ({ icon, name, color, width, url, link }, index) => (
                  <div
                    key={index}
                    className="flex relative flex-col items-center pt-3"
                  >
                    {/* Qistirgich (Clothespin) */}
                    <div className="absolute -top-0 left-1/2 -translate-x-1/2 w-3.5 h-7 bg-orange rounded-sm z-20 shadow-md border border-white/30"></div>

                    {/* Kartochka */}
                    <div
                      className="w-20 md:w-40 lg:w-40 p-2 rounded-lg mr-5 my-1.5 move skills--card--width shadow-md"
                      style={{ background: color }}
                    >
                      <div
                        className={`text-4xl text-white mb-3 m-auto pt-2 ${styles.flex}`}
                      >
                        {icon ? (
                          icon
                        ) : (
                          <img
                            src={url}
                            alt="logo"
                            className="w-[36px] h-[36px]"
                          />
                        )}
                      </div>
                      <a
                        href={link}
                        rel="noreferrer"
                        target="_blank"
                        className="mb-2 text-2xl font-semibold tracking-tight text-white text-center block"
                        style={{ fontSize: width ? width : undefined }}
                      >
                        <h1 className="text-xs md:text-2xl">{name}</h1>
                      </a>
                    </div>
                  </div>
                )
              )}
            </Marquee>
          </div>
        </div>{" "}
      </div>
    </section>
  );
};

export default Skills;
