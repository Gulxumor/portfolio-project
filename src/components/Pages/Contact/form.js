import { useState } from "react";
import {ReactTyped} from "react-typed";
import { useTranslation } from "react-i18next";
import { styles } from "../../../utils/tailwind_variables";

const FORM_FIELDS = [
  {
    id: "fullName",
    name: "FullName",
    type: "text",
    minLength: 3,
    labelKey: "contact.fullName",
    extraClass: "form__input",
  },
  {
    id: "email",
    name: "email",
    type: "email",
    labelKey: "contact.email",
  },
  {
    id: "message",
    name: "text",
    isTextarea: true,
    minLength: 5,
    labelKey: "contact.msg",
  },
];

const Forms = () => {
  const { t,i18n } = useTranslation();
  const [status, setStatus] = useState("IDLE"); // IDLE | SUBMITTING | SUCCESS | ERROR
let isArabic = i18n.language==="ar"
  const handleSubmit = async (e) => {
    e.preventDefault(); // Boshqa sahifaga o'tib ketishini to'xtatadi
    setStatus("SUBMITTING");

    const form = e.target;
    const data = new FormData(form);

    try {
      const response = await fetch("https://formspree.io/f/xbjvkywl", {
        method: "POST",
        body: data,
        headers: {
          Accept: "application/json",
        },
      });

      if (response.ok) {
        setStatus("SUCCESS");
        form.reset(); // Barcha input va textarea larni avtomatik tozalaydi!
        
        // 4 soniyadan keyin xabarnomani yashirish (ixtiyoriy)
        setTimeout(() => setStatus("IDLE"), 4000);
      } else {
        setStatus("ERROR");
      }
    } catch (error) {
      setStatus("ERROR");
    }
  };
  const translatedText = t("contact.get_touch") || "Get in touch"

  return (
    <section dir={isArabic ? "rtl" : "ltr"}>
      <div className="py-4 flex flex-col justify-center sm:py-12 wrap">
        <div className="relative sm:max-w-xl sm:mx-auto">
          <div className={styles.form__square}></div>
          <div className="relative px-10 py-5 bg-white shadow-lg sm:rounded-3xl sm:p-14 transform hover:origin-center">
            <form onSubmit={handleSubmit} className="max-w-md mx-auto">
              <div className="w-[300px] h-9">
                <ReactTyped
                  loop
                  cursorChar=" "
                  backSpeed={50}
                  typeSpeed={100}
                  showCursor={true}
                  strings={[translatedText]}
                  className="text-3xl text-orange font-medium form--text-smaller"
                />
              </div>

              <div className="divide-y divide-gray-200">
                <div className="py-8 text-base leading-6 space-y-4 text-gray-700 sm:text-lg sm:leading-7">
                  {FORM_FIELDS.map(
                    ({
                      id,
                      name,
                      type,
                      minLength,
                      labelKey,
                      extraClass = "",
                      isTextarea,
                    }) => {
                      const FieldTag = isTextarea ? "textarea" : "input";

                      return (
                        <div key={id} className="relative">
                          <FieldTag
                            required
                            id={id}
                            name={name}
                            type={!isTextarea ? type : undefined}
                            placeholder=" "
                            minLength={minLength}
                            className={`${styles.form__input} ${extraClass}.trim()`}
                          />
                          <label htmlFor={id} className={styles.form__label}>
                            {t(labelKey)}
                          </label>
                        </div>
                      );
                    }
                  )}

                  <div className="relative">
                    <button
                      type="submit"
                      disabled={status === "SUBMITTING"}
                      className={styles.form__btn}
                    >
                      {status === "SUBMITTING"
                        ?t('contact.sending')
                        : t("contact.submit")}
                    </button>
                  </div>
    {/* Natija xabari */}
                  {status === "SUCCESS" && (
                    <p className="text-green-600 text-sm font-medium mt-2">
                      {t("contact.sent")}
                    </p>
                  )}
                  {status === "ERROR" && (
                    <p className="text-red-600 text-sm font-medium mt-2">
                      {t("contact.error")}

                    </p>
                  )}
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Forms;