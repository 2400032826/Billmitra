import { useState } from "react";
import { X } from "lucide-react";

type LanguageModalProps = {
  isOpen: boolean;
  onClose: () => void;
  onSelectLanguage: (language: string) => void;
};

const languages = [
  { code: "en", name: "English", flag: "🇬🇧" },
  { code: "te", name: "తెలుగు", flag: "🇮🇳" },
  { code: "kn", name: "ಕನ್ನಡ", flag: "🇮🇳" },
  { code: "hi", name: "हिन्दी", flag: "🇮🇳" },
  { code: "ta", name: "தமிழ்", flag: "🇮🇳" },
  { code: "ml", name: "മലയാളം", flag: "🇮🇳" },
];

function LanguageModal({
  isOpen,
  onClose,
  onSelectLanguage,
}: LanguageModalProps) {
  const [selected, setSelected] = useState("en");

  if (!isOpen) return null;

  const handleContinue = () => {
    onSelectLanguage(selected);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center px-4 bg-black/40 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="language-modal-title"
        onClick={(e) => e.stopPropagation()}
        className="bg-white w-full max-w-2xl rounded-3xl shadow-2xl p-8 sm:p-10 relative"
      >
        <button
          onClick={onClose}
          aria-label="Close language selector"
          className="absolute top-5 right-5 text-gray-400 hover:text-gray-700 transition"
        >
          <X size={22} />
        </button>

        <h2
          id="language-modal-title"
          className="text-3xl sm:text-4xl font-bold text-center"
        >
          🌍 Select Your Language
        </h2>

        <p className="text-center text-gray-500 mt-3">
          Choose your preferred language before creating invoices.
        </p>

        <div className="grid sm:grid-cols-3 gap-4 mt-8">
          {languages.map((lang) => (
            <button
              key={lang.code}
              onClick={() => setSelected(lang.code)}
              className={`p-4 rounded-2xl border text-base sm:text-lg font-semibold transition-all duration-200 flex items-center justify-center gap-2 ${
                selected === lang.code
                  ? "bg-yellow-500 text-white border-yellow-500 shadow-md"
                  : "bg-white text-gray-700 border-gray-200 hover:bg-yellow-50 hover:border-yellow-300"
              }`}
            >
              <span>{lang.name}</span>
              <span>{lang.flag}</span>
            </button>
          ))}
        </div>

        <div className="flex justify-center mt-8">
          <button
            onClick={handleContinue}
            className="bg-yellow-500 text-white px-10 py-3 rounded-xl font-bold hover:bg-yellow-600 transition shadow-lg"
          >
            Continue
          </button>
        </div>
      </div>
    </div>
  );
}

export default LanguageModal;