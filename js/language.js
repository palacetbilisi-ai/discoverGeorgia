
// ===== DISCOVER GEORGIA LANGUAGE SWITCHER =====

const translations = {
    ka: {
        home: "მთავარი",
        destinations: "ადგილები",
        culture: "კულტურა",
        explore: "აღმოაჩინე",
        hiddenGems: "დამალული ადგილები",
        planner: "დაგეგმე",
        quiz: "ქვიზი",
        favorites: "რჩეულები",
        about: "ჩვენს შესახებ",
        contact: "კონტაქტი"
    },

    en: {
        home: "Home",
        destinations: "Destinations",
        culture: "Culture",
        explore: "Explore",
        hiddenGems: "Hidden Gems",
        planner: "Trip Planner",
        quiz: "Quiz",
        favorites: "Favorites",
        about: "About Us",
        contact: "Contact"
    }
};

// Apply selected language
function setLanguage(language) {
    const selectedLanguage = translations[language]
        ? language
        : "ka";

    localStorage.setItem("discoverLanguage", selectedLanguage);

    document.documentElement.lang = selectedLanguage;

    // Translate all elements with data-translate
    document.querySelectorAll("[data-translate]").forEach(element => {
        const key = element.dataset.translate;

        if (translations[selectedLanguage][key]) {
            element.textContent = translations[selectedLanguage][key];
        }
    });

    // Update language buttons
    document.querySelectorAll(".language-button").forEach(button => {
        button.classList.toggle(
            "selected",
            button.dataset.language === selectedLanguage
        );
    });
}

// Language button events
document.addEventListener("DOMContentLoaded", () => {
    const savedLanguage =
        localStorage.getItem("discoverLanguage") || "ka";

    document.querySelectorAll(".language-button").forEach(button => {
        button.addEventListener("click", () => {
            setLanguage(button.dataset.language);
        });
    });

    setLanguage(savedLanguage);
});
