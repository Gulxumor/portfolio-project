import { useTranslation } from "react-i18next";
import { BsPersonWorkspace, BsTelephoneOutbound } from "react-icons/bs";
import { AiFillHome, AiOutlineFileDone, AiOutlineUser } from "react-icons/ai";
import {
  FaFacebook,
  FaGithub,
  FaPinterest,
  FaTelegram,
} from "react-icons/fa";

export const social = [
  {
    href: "github.com/Gulxumor",
    color:"hover:text-black",
    icon: <FaGithub />,
  },
  {
    href: "t.me/Yoqubova_Gulxumor",
    color:"hover:text-blue-400",
    icon: <FaTelegram />,
  },
  {
    href: "https://www.facebook.com/profile.php?id=100092847492429",
    color:"hover:text-blue-600",
    icon: <FaFacebook />,
  },
  {
    color:"hover:text-black",
    href: "twitter.com/Gulxumorr",
    icon:   <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      className="w-5 h-5"
    >
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  },
  {
    color:"hover:text-red-600 ",
    href: "pinterest.com/gulxumoryoqubova/",
    icon: <FaPinterest />,
  },
];

export const useNavbar = () => {
  const { t } = useTranslation();
  const nav_icons = () => [
    {
      href: "#home",
      icon: <AiFillHome />,
      text: t("navbar.home"),
    },
    {
      href: "#about",
      icon: <AiOutlineUser />,
      text: t("navbar.about"),
    },
    {
      href: "#skills",
      icon: <AiOutlineFileDone />,
      text: t("navbar.skills"),
    },
    {
      href: "#portfolio",
      icon: <BsPersonWorkspace />,
      text: t("navbar.portfolio"),
    },

    {
      href: "#contact",
      icon: <BsTelephoneOutbound />,
      text: t("navbar.contact"),
    },
  ];
  return { nav_icons };
};
