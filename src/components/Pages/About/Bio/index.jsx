import { PiGameControllerFill } from "react-icons/pi";
import { styles } from "../../../../utils/tailwind_variables";
import { useTranslation } from "react-i18next";
import {
  FaBookReader,
  FaGifts,
  FaMailBulk,
  FaPassport,
  FaPhoneAlt,
  FaSearchLocation,
} from "react-icons/fa";

const Bio = () => {
  const { t } = useTranslation();
  return (
    <div className="flex justify-between flex-wrap text-xs md:text-base lg:text-base">
      <ul>
        <li className={styles.socials__Ul}>
          <FaGifts color="orange" className="mr-3" />
          <span>
            <label className="mr-3">{t("about.bio.birthday")}:</label> 06. 04.
            2005
          </span>
        </li>
        <li className={styles.socials__Ul}>
          <FaPassport color="orange" className="mr-3" />
          <span>
            <label className="mr-3">{t("about.bio.age")}:</label>
            {new Date().getFullYear() - 2005} {t("about.bio.years")}
          </span>
        </li>

        <li className={styles.socials__Ul}>
          <FaSearchLocation color="orange" className="mr-3" />
          <span>
            <label className="mr-3">{t("about.bio.address")}:</label>
            <a
              href="https://www.google.com/maps?q=41.2430556,69.3663695"
              className="socials__btn"
              target="_blank"
              rel="noopener noreferrer"
            >
              {t("about.bio.fullAddress")}
            </a>
          </span>
        </li>

        <li className={styles.socials__Ul}>
          <PiGameControllerFill color="orange" className="mr-3" />
          <span>
            <label className="mr-3">{t("about.bio.interests")}:</label>
            {t("about.bio.interests_desc")}
          </span>
        </li>
      </ul>
      <ul className="mr-5">
        <li className={styles.socials__Ul}>
          <FaBookReader color="orange" className="mr-3" />
          <span>
            <label className="mr-3">{t("about.bio.study")}:</label>
            {t("about.bio.study_place")}
          </span>
        </li>
        <li className={`${styles.socials__Ul} flex items-center`}>
          <FaMailBulk color="orange" className="mr-3" />
          <span>
            <label className="mr-3">{t("about.bio.mail")}:</label>
            <a
              href="mailto:erkinjonovagulxumor2005@gmail.com"
              className="socials__btn"
            >
              erkinjonovagulxumor2005@gmail.com
            </a>
          </span>
        </li>
        <li className={styles.socials__Ul}>
          <FaPhoneAlt color="orange" className="mr-3" />
          <span>
            <label className="mr-3">{t("about.bio.phone")}:</label>
            <a href="tel:+998911074676" className="socials__btn">
              +998 (91) 107 - 46 - 76
            </a>
          </span>
        </li>
      </ul>
    </div>
  );
};

export default Bio;