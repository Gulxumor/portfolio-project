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
    color: "hover:bg-red-500",
    label: "Pinterest",
    arcOffsets: "-translate-y-7",
  },
  {
    href: "https://github.com/Gulxumor",
    icon: <FaGithub color="white" />,
    color: "hover:bg-black",
    label: "GitHub",
    arcOffsets: "-translate-y-2",
  },
  {
    href: "https://t.me/RaxmiddinovMustafo",
    icon: <FaTelegramPlane color="white" />,
    color: "hover:bg-blue-400",
    label: "Telegram",
    arcOffsets: "-translate-y-0",
  },
  {
    href: "https://linkedin.com/",
    icon: <FaLinkedinIn color="white" />,
    color: "hover:bg-black",
    label: "LinkedIn",
    arcOffsets: "-translate-y-0",
  },
  {
    href: "https://www.facebook.com/profile.php?id=100092847492429",
    icon: <FaFacebookF color="white" />,
    color: "hover:bg-blue-600",
    label: "Facebook",
    arcOffsets: "-translate-y-2",
  },

  {
    href: "https://twitter.com/Gulxumorr",
    icon: <FaTwitter color="white" />,
    color: "hover:bg-black",
    label: "Twitter",
    arcOffsets: "-translate-y-7",
  },
];

const Socials = () => {
  return (
    <ul className={`${styles.flex} w-full gap-3 mt-4`}>
      {SOCIAL_LINKS.map((item, index) => (
        <li
          key={index}
          className={`${
            styles.flex
          } rounded-full border-white border-2 w-9 h-9 bg-orange ${
            item.color || ""
          } transition-all duration-300 ${item.arcOffsets || ""}`}
        >
          <a
            href={item.href}
            target="_blank"
            aria-label={item.label}
            rel="noopener noreferrer"
            className={`w-full h-full ${styles.flex} transition-transform duration-300 hover:scale-110 `}
          >
            {item.icon}
          </a>
        </li>
      ))}
    </ul>
  );
};

export default Socials;