
// ==============================
// DISCOVER GEORGIA - MAIN JS
// ==============================

// LANGUAGE SYSTEM

const translations = {
    ka: {
        home: "მთავარი",
        destinations: "ადგილები",
        culture: "კულტურა",
        explore: "აღმოაჩინე",
        hidden: "საგანძური",
        about: "ჩვენ შესახებ",
        plan: "დაგეგმე მოგზაურობა ↗",

        heroEyebrow: "✦ აღმოაჩინე საქართველო",
        heroTitle: 'აღმოაჩინე ადგილი,<br>რომელსაც <span>საქართველო</span> ჰქვია.',
        heroText: "იმოგზაურე ისტორიაში, შეიგრძენი კულტურა და აღმოაჩინე ბუნების საოცრებები.",
        discoverBtn: "აღმოაჩინე საქართველო ↗",
        learnBtn: "გაიგე მეტი",

        regions: "რეგიონი",
        experiences: "შთაბეჭდილება",
        country: "განსაკუთრებული ქვეყანა",
        scroll: "ჩამოწიე ქვემოთ",

        introLabel: "WELCOME TO GEORGIA",
        introTitle: 'პატარა ქვეყანა,<br><span>დიდი ისტორიით.</span>',
        introText: "საქართველო არის ქვეყანა, სადაც უძველესი ისტორია, ულამაზესი ბუნება და სტუმართმოყვარეობა ერთიანდება. აღმოაჩინე უნიკალური ადგილები და შექმენი შენი დაუვიწყარი მოგზაურობა.",
        moreAbout: "გაიცანი საქართველო ↗",

        placesLabel: "EXPLORE THE COUNTRY",
        placesTitle: 'პოპულარული <span>მიმართულებები</span>',
        allPlaces: "ყველა მიმართულება ↗",

        kazbegiText: "მთები, თავისუფლება და დაუვიწყარი ხედები",
        tbilisiText: "ისტორია და თანამედროვე ცხოვრება",
        svanetiText: "კოშკები, მთები და უძველესი ტრადიციები",

        cultureLabel: "OUR HERITAGE",
        cultureTitle: 'კულტურა, რომელიც<br><span>საუკუნეებს აერთიანებს.</span>',
        cultureText: "აღმოაჩინე ქართული ტრადიციები, სამზარეულო, ხელოვნება და სტუმართმოყვარეობა.",
        cultureBtn: "გაეცანი კულტურას ↗",

        footerText: "აღმოაჩინე საქართველო. შეიგრძენი მისი სილამაზე.",
        footerMade: "შექმნილია სიყვარულით 🇬🇪"
    },

    en: {
        home: "Home",
        destinations: "Destinations",
        culture: "Culture",
        explore: "Explore",
        hidden: "Hidden Gems",
        about: "About Us",
        plan: "Plan Your Trip ↗",

        heroEyebrow: "✦ DISCOVER GEORGIA",
        heroTitle: 'Discover a place<br>called <span>Georgia.</span>',
        heroText: "Travel through history, experience the culture and discover the wonders of nature.",
        discoverBtn: "Explore Georgia ↗",
        learnBtn: "Learn More",

        regions: "Regions",
        experiences: "Experiences",
        country: "Unique Country",
        scroll: "SCROLL TO EXPLORE",

        introLabel: "WELCOME TO GEORGIA",
        introTitle: 'A small country,<br><span>with a great history.</span>',
        introText: "Georgia is a country where ancient history, beautiful nature and legendary hospitality come together. Discover unique places and create your unforgettable journey.",
        moreAbout: "Get to Know Georgia ↗",

        placesLabel: "EXPLORE THE COUNTRY",
        placesTitle: 'Popular <span>Destinations</span>',
        allPlaces: "All Destinations ↗",

        kazbegiText: "Mountains, freedom and unforgettable views",
        tbilisiText: "History meets modern life",
        svanetiText: "Towers, mountains and ancient traditions",

        cultureLabel: "OUR HERITAGE",
        cultureTitle: 'A culture that<br><span>connects centuries.</span>',
        cultureText: "Discover Georgian traditions, cuisine, art and legendary hospitality.",
        cultureBtn: "Explore Our Culture ↗",

        footerText: "Discover Georgia. Experience its beauty.",
        footerMade: "Made with love 🇬🇪"
    }
};

let currentLanguage = "ka";

const languageToggle = document.getElementById("languageToggle");

function changeLanguage() {
    currentLanguage = currentLanguage === "ka" ? "en" : "ka";

    document.documentElement.lang = currentLanguage;

    document.querySelectorAll("[data-i18n]").forEach(element => {
        const key = element.dataset.i18n;

        if (translations[currentLanguage][key]) {
            element.innerHTML = translations[currentLanguage][key];
        }
    });

    languageToggle.textContent =
        currentLanguage === "ka" ? "EN" : "KA";
}

languageToggle.addEventListener("click", changeLanguage);


// MOBILE NAVIGATION

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("active");

    menuToggle.textContent =
        navLinks.classList.contains("active") ? "✕" : "☰";
});

// Close menu after selecting a link

document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");
        menuToggle.textContent = "☰";
    });
});


// CONSOLE MESSAGE

console.log(
    "%c DISCOVER GEORGIA 🇬🇪 ",
    "background: #c9a45c; color: #101b17; padding: 10px; font-weight: bold;"
);

console.log("Welcome to Discover Georgia!");
