import { styles } from "../../../../utils/tailwind_variables";
import {
  FaFacebookF,
  FaGithub,
  FaLinkedinIn,
  FaPinterestP,
  FaTelegramPlane,
  FaTwitter,
} from "react-icons/fa";

// Ijtimoiy tarmoqlar ma'lumotlarini alohida massivga ajratamiz (DRY - Don't Repeat Yourself prinsipi)
const SOCIAL_LINKS = [
  {
    href: "https://www.pinterest.com/gulxumoryoqubova/",
    icon: <FaPinterestP color="white" />,
    label: "Pinterest",
  },
  {
    href: "https://t.me/RaxmiddinovMustafo",
    icon: <FaTelegramPlane color="white" />,
    label: "Telegram",
  },
  {
    href: "https://www.facebook.com/profile.php?id=100092847492429",
    icon: <FaFacebookF color="white" />,
    label: "Facebook",
  },
  {
    href: "https://linkedin.com/",
    icon: <FaLinkedinIn color="white" />,
    label: "LinkedIn",
  },
  {
    href: "https://twitter.com/Gulxumorr",
    icon: <FaTwitter color="white" />,
    label: "Twitter",
  },
  {
    href: "https://github.com/Gulxumor",
    icon: <FaGithub color="white" />,
    label: "GitHub",
  },
];

const Socials = () => {
  return (
    <ul className={`${styles.flex} w-full gap-2 mt-5`}>
      {SOCIAL_LINKS.map((item, index) => (
        <li key={index} className={styles.socials}>
          <a href={item.href} target="_blank" rel="noopener noreferrer">
            {item.icon}
          </a>
        </li>
      ))}
    </ul>
  );
};

export default Socials;