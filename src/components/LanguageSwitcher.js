import { useState, useRef, useEffect } from "react";
import { useTranslation } from "react-i18next";

const languages = [
  { code: "uz", label: "O'zbekcha" },
  { code: "ru", label: "Русский" },
  { code: "en", label: "English" },
  { code: "tr", label: "Türkçe" },
  { code: "ar", label: "العربية" },
  { code: "kr", label: "한국어" },
];

const LanguageSwitcher = () => {
  const { i18n } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  // Hozirgi tanlangan tilni topamiz
  const currentLang = languages.find((lang) => lang.code === i18n.language) || languages[0];

  // Tilni o'zgartirish
  const handleSelect = (code) => {
    i18n.changeLanguage(code);
    localStorage.setItem("locale", code);
    setIsOpen(false);
  };

  // Tashqariga bosilganda menyuni yopish
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="mt-2 inline-block text-left z-999 ml-6 relative" ref={dropdownRef}>
      {/* Asosiy tugma */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-10 py-2 bg-white/90 backdrop-blur-md border border-gray-200 rounded-lg shadow-sm hover:bg-orange hover:text-white transition-all text-gray-700 font-medium cursor-pointer"
      >
        <span className="w-6 h-6 flex items-center justify-center bg-orange-500 text-white rounded text-xs font-bold uppercase shadow-xs">
          {currentLang.code}
        </span>
        <span className="text-sm">{currentLang.label}</span>
        <svg
          className={`w-4 h-4 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {/* Ochiladigan menyu (Dropdown) */}
      {isOpen && (
        <div className="absolute right-0 mt-2 w-48 bg-white border-gray-100 rounded-xl shadow-xl z-50 overflow-hidden border">
          {languages.map((item) => (
            <button
              key={item.code}
              onClick={() => handleSelect(item.code)}
              className={`w-full flex items-center gap-3 px-4 py-2.5 text-left text-sm transition-colors cursor-pointer ${
                i18n.language === item.code
                  ? "bg-orange-500 text-white font-semibold"
                  : `hover:bg-orange hover:text-white`
              }`}
            >
              <span className={`w-6 h-6 flex items-center justify-center rounded text-xs font-bold uppercase ${
                i18n.language === item.code ? "bg-white/20 text-white" : "bg-gray-100 text-gray-800"
              }`}>
                {item.code}
              </span>
              <span>{item.label}</span>
            </button>
          ))}
        </div>
      )}

    </div>
  );
};

export default LanguageSwitcher;