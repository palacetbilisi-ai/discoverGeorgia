
// ==========================================
// DISCOVER GEORGIA - EXPLORE
// ==========================================

let currentLanguage = "ka";
let activeFilter = "all";

const activities = [
    {
        id: 1,
        category: "hiking",
        name: { ka: "ლაშქრობა ყაზბეგში", en: "Hiking in Kazbegi" },
        location: { ka: "ყაზბეგი, მცხეთა-მთიანეთი", en: "Kazbegi, Mtskheta-Mtianeti" },
        description: {
            ka: "აღმოაჩინე კავკასიონის მთები და გაიარე ულამაზესი ბილიკები ყაზბეგის გარშემო.",
            en: "Discover the Caucasus Mountains and explore beautiful hiking trails around Kazbegi."
        },
        image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=900&q=85",
        level: { ka: "საშუალო", en: "Moderate" },
        duration: { ka: "1–2 დღე", en: "1–2 days" }
    },
    {
        id: 2,
        category: "hiking",
        name: { ka: "უშგულის ბილიკები", en: "Ushguli Trails" },
        location: { ka: "სვანეთი", en: "Svaneti" },
        description: {
            ka: "გაიცანი სვანეთის მთიანი სოფლები, კოშკები და ულამაზესი ალპური პეიზაჟები.",
            en: "Explore Svaneti's mountain villages, medieval towers and beautiful alpine landscapes."
        },
        image: "https://images.unsplash.com/photo-1464278533981-50106e6176b1?auto=format&fit=crop&w=900&q=85",
        level: { ka: "რთული", en: "Challenging" },
        duration: { ka: "2–3 დღე", en: "2–3 days" }
    },
    {
        id: 3,
        category: "hiking",
        name: { ka: "ბორჯომის ტყის ბილიკები", en: "Borjomi Forest Trails" },
        location: { ka: "ბორჯომი", en: "Borjomi" },
        description: {
            ka: "ისეირნე ეროვნული პარკის ტყეებში და დატკბი სუფთა ჰაერითა და ბუნებით.",
            en: "Walk through the national park's forests and enjoy fresh air and nature."
        },
        image: "https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=900&q=85",
        level: { ka: "მარტივი", en: "Easy" },
        duration: { ka: "2–4 საათი", en: "2–4 hours" }
    },
    {
        id: 4,
        category: "water",
        name: { ka: "რაფტინგი არაგვზე", en: "Rafting on the Aragvi" },
        location: { ka: "არაგვის ხეობა", en: "Aragvi Valley" },
        description: {
            ka: "შეიგრძენი მდინარის დინების ენერგია და აღმოაჩინე რაფტინგის თავგადასავალი.",
            en: "Experience the energy of the river and discover the excitement of rafting."
        },
        image: "https://images.unsplash.com/photo-1530866495561-507c9faab2ed?auto=format&fit=crop&w=900&q=85",
        level: { ka: "საშუალო", en: "Moderate" },
        duration: { ka: "2–3 საათი", en: "2–3 hours" }
    },
    {
        id: 5,
        category: "water",
        name: { ka: "ნავით გასეირნება მარტვილში", en: "Boat Ride in Martvili" },
        location: { ka: "მარტვილის კანიონი", en: "Martvili Canyon" },
        description: {
            ka: "დაათვალიერე გამჭვირვალე წყლები, მწვანე კლდეები და ულამაზესი კანიონი.",
            en: "Discover crystal-clear waters, green cliffs and a beautiful canyon."
        },
        image: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=900&q=85",
        level: { ka: "მარტივი", en: "Easy" },
        duration: { ka: "1 საათი", en: "1 hour" }
    },
    {
        id: 6,
        category: "water",
        name: { ka: "კაიაკინგი", en: "Kayaking" },
        location: { ka: "საქართველო", en: "Georgia" },
        description: {
            ka: "გაეცანი წყლის აქტივობებს და აღმოაჩინე საქართველოს მდინარეებისა და ტბების სილამაზე.",
            en: "Explore water activities and discover the beauty of Georgia's rivers and lakes."
        },
        image: "https://images.unsplash.com/photo-1504851149312-7a075b496cc7?auto=format&fit=crop&w=900&q=85",
        level: { ka: "საშუალო", en: "Moderate" },
        duration: { ka: "2–4 საათი", en: "2–4 hours" }
    },
    {
        id: 7,
        category: "extreme",
        name: { ka: "პარაპლანი გუდაურში", en: "Paragliding in Gudauri" },
        location: { ka: "გუდაური", en: "Gudauri" },
        description: {
            ka: "იხილე კავკასიონის მთები ფრენის გამოცდილებით, კვალიფიციურ ინსტრუქტორთან ერთად.",
            en: "See the Caucasus Mountains from above with a qualified paragliding instructor."
        },
        image: "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?auto=format&fit=crop&w=900&q=85",
        level: { ka: "ინსტრუქტორთან", en: "With instructor" },
        duration: { ka: "15–30 წუთი", en: "15–30 minutes" }
    },
    {
        id: 8,
        category: "extreme",
        name: { ka: "ზიპლაინი", en: "Ziplining" },
        location: { ka: "საქართველო", en: "Georgia" },
        description: {
            ka: "ისიამოვნე სისწრაფით და დატკბი ბუნების ხედებით სპეციალურად მოწყობილ ზიპლაინზე.",
            en: "Enjoy speed and scenic views on a professionally installed zipline."
        },
        image: "https://images.unsplash.com/photo-1527004013197-933c4bb611b3?auto=format&fit=crop&w=900&q=85",
        level: { ka: "ინსტრუქტორთან", en: "With instructor" },
        duration: { ka: "15–30 წუთი", en: "15–30 minutes" }
    },
    {
        id: 9,
        category: "winter",
        name: { ka: "თხილამურებით სრიალი", en: "Skiing" },
        location: { ka: "გუდაური", en: "Gudauri" },
        description: {
            ka: "ისიამოვნე ზამთრის სეზონით და აღმოაჩინე კავკასიონის სათხილამურო ტრასები.",
            en: "Enjoy the winter season and discover the ski slopes of the Caucasus."
        },
        image: "https://images.unsplash.com/photo-1517299321609-52687d1bc55a?auto=format&fit=crop&w=900&q=85",
        level: { ka: "სხვადასხვა დონე", en: "All levels" },
        duration: { ka: "ნახევარი ან სრული დღე", en: "Half or full day" }
    },
    {
        id: 10,
        category: "winter",
        name: { ka: "სნოუბორდი", en: "Snowboarding" },
        location: { ka: "ბაკურიანი", en: "Bakuriani" },
        description: {
            ka: "აღმოაჩინე სნოუბორდის სამყარო და ისიამოვნე თოვლიანი მთების ხედებით.",
            en: "Discover snowboarding and enjoy the views of snow-covered mountains."
        },
        image: "https://images.unsplash.com/photo-1454496522488-7a8e488e8606?auto=format&fit=crop&w=900&q=85",
        level: { ka: "სხვადასხვა დონე", en: "All levels" },
        duration: { ka: "ნახევარი ან სრული დღე", en: "Half or full day" }
    },
    {
        id: 11,
        category: "nature",
        name: { ka: "ცხენოსნობა", en: "Horse Riding" },
        location: { ka: "კავკასიონის მთები", en: "Caucasus Mountains" },
        description: {
            ka: "აღმოაჩინე ბუნება ცხენით გასეირნებისას და დატკბი მთის პეიზაჟებით.",
            en: "Discover nature on horseback and enjoy beautiful mountain scenery."
        },
        image: "https://images.unsplash.com/photo-1534307671663-4f6933e8a5d7?auto=format&fit=crop&w=900&q=85",
        level: { ka: "მარტივი", en: "Easy" },
        duration: { ka: "1–3 საათი", en: "1–3 hours" }
    },
    {
        id: 12,
        category: "nature",
        name: { ka: "ფოტოგრაფიული ტური", en: "Photography Tour" },
        location: { ka: "სვანეთი და ყაზბეგი", en: "Svaneti and Kazbegi" },
        description: {
            ka: "გადაიღე საქართველოს ბუნების, მთებისა და ისტორიული სოფლების დაუვიწყარი ხედები.",
            en: "Capture unforgettable views of Georgia's landscapes, mountains and historic villages."
        },
        image: "https://images.unsplash.com/photo-1472396961693-142e6e269027?auto=format&fit=crop&w=900&q=85",
        level: { ka: "მარტივი", en: "Easy" },
        duration: { ka: "ნახევარი დღე", en: "Half day" }
    }
];


// ==========================================
// TRANSLATIONS
// ==========================================

const exploreTranslations = {
    ka: {
        home: "მთავარი",
        destinations: "ადგილები",
        culture: "კულტურა",
        explore: "აღმოაჩინე",
        hidden: "საგანძური",
        about: "ჩვენ შესახებ",
        plan: "დაგეგმე მოგზაურობა ↗",
        eyebrow: "✦ თავგადასავალი აქ იწყება",
        heroTitle: 'იგრძენი თავისუფლება.<br><span>აღმოაჩინე საქართველო.</span>',
        heroText: "მთები, მდინარეები, თავგადასავლები და დაუვიწყარი გამოცდილებები. შენი შემდეგი აღმოჩენა აქ იწყება.",
        heroButton: "თავგადასავლების ნახვა ↓",
        stat1: "აქტივობის კატეგორია",
        stat2: "თავგადასავალი",
        stat3: "აღმოჩენის შესაძლებლობა",
        sectionLabel: "იპოვე შენი თავგადასავალი",
        sectionTitle: 'აირჩიე შენი <span>თავგადასავალი.</span>',
        sectionDescription: "მოძებნე აქტივობა შენი ინტერესების მიხედვით.",
        search: "მოძებნე აქტივობა ან ადგილი...",
        filterAll: "ყველა",
        filterHiking: "ლაშქრობა",
        filterWater: "წყლის აქტივობები",
        filterExtreme: "ექსტრიმი",
        filterWinter: "ზამთარი",
        filterNature: "ბუნება",
        resultsLabel: "აღმოაჩინე შენი შემდეგი გამოცდილება",
        results: "თავგადასავალი",
        details: "დეტალურად ნახვა ↗",
        emptyTitle: "ვერაფერი მოიძებნა",
        emptyText: "სცადე სხვა საძიებო სიტყვა ან კატეგორია.",
        resetButton: "ფილტრების გასუფთავება",
        featureLabel: "ჩვეულებრივის მიღმა",
        featureTitle: "საქართველო შენი შემდეგი დიდი თავგადასავალია.",
        featureText: "აღმოაჩინე კავკასიონის მთები, ულამაზესი ხეობები, მდინარეები და ბუნებრივი საოცრებები.",
        featureButton: "ადგილების აღმოჩენა ↗",
        safetyLabel: "იმოგზაურე პასუხისმგებლობით",
        safetyTitle: 'თავგადასავალი იწყება <span>უსაფრთხოებით.</span>',
        safetyText: "აქტივობის დაწყებამდე შეამოწმე ამინდი, შეარჩიე შესაბამისი აღჭურვილობა და საჭიროების შემთხვევაში მიმართე პროფესიონალ ინსტრუქტორს.",
        safety1: "შეამოწმე ამინდის პირობები",
        safety2: "გამოიყენე შესაბამისი აღჭურვილობა",
        safety3: "დაიცავი ბუნება და გარემო",
        safetyNote: "უსაფრთხოება: აქტივობა დაგეგმე კვალიფიციურ სპეციალისტთან და ადგილობრივი პირობების გათვალისწინებით.",
        bannerLabel: "შენი შემდეგი მოგზაურობა",
        bannerTitle: "შენი თავგადასავალი გელოდება.",
        bannerText: "დაგეგმე შენი შემდეგი მოგზაურობა საქართველოში.",
        bannerButton: "დაგეგმე მოგზაურობა ↗",
        footerText: "აღმოაჩინე საქართველო. შეიგრძენი მისი სილამაზე."
    },

    en: {
        home: "Home",
        destinations: "Destinations",
        culture: "Culture",
        explore: "Explore",
        hidden: "Hidden Gems",
        about: "About Us",
        plan: "Plan Your Trip ↗",
        eyebrow: "✦ ADVENTURE STARTS HERE",
        heroTitle: 'Feel the freedom.<br><span>Discover Georgia.</span>',
        heroText: "Mountains, rivers, adventures and unforgettable experiences. Your next discovery starts here.",
        heroButton: "Explore Adventures ↓",
        stat1: "Activity categories",
        stat2: "Adventures",
        stat3: "Possibilities to explore",
        sectionLabel: "FIND YOUR ADVENTURE",
        sectionTitle: 'Choose your <span>adventure.</span>',
        sectionDescription: "Find an activity based on your interests.",
        search: "Search activities or places...",
        filterAll: "All",
        filterHiking: "Hiking",
        filterWater: "Water Activities",
        filterExtreme: "Extreme",
        filterWinter: "Winter",
        filterNature: "Nature",
        resultsLabel: "Discover your next experience",
        results: "adventures",
        details: "Explore Details ↗",
        emptyTitle: "No results found",
        emptyText: "Try another search term or category.",
        resetButton: "Clear Filters",
        featureLabel: "BEYOND THE ORDINARY",
        featureTitle: "Georgia is your next great adventure.",
        featureText: "Discover the Caucasus Mountains, beautiful valleys, rivers and natural wonders.",
        featureButton: "Explore Destinations ↗",
        safetyLabel: "ADVENTURE RESPONSIBLY",
        safetyTitle: 'Adventure starts with <span>safety.</span>',
        safetyText: "Before starting an activity, check the weather, choose appropriate equipment and contact a professional instructor when needed.",
        safety1: "Check weather conditions",
        safety2: "Use appropriate equipment",
        safety3: "Respect nature and the environment",
        safetyNote: "Safety: Plan activities with qualified professionals and consider local conditions.",
        bannerLabel: "YOUR NEXT JOURNEY",
        bannerTitle: "Your next adventure is waiting.",
        bannerText: "Plan your next journey in Georgia.",
        bannerButton: "Plan Your Trip ↗",
        footerText: "Discover Georgia. Experience its beauty."
    }
};


// ==========================================
// ELEMENTS
// ==========================================

const exploreGrid = document.getElementById("exploreGrid");
const activitySearch = document.getElementById("activitySearch");
const resultsCount = document.getElementById("resultsCount");
const exploreEmpty = document.getElementById("exploreEmpty");

const activityModal = document.getElementById("activityModal");

const categoryNames = {
    hiking: { ka: "ლაშქრობა", en: "HIKING" },
    water: { ka: "წყლის აქტივობები", en: "WATER ACTIVITIES" },
    extreme: { ka: "ექსტრიმი", en: "EXTREME" },
    winter: { ka: "ზამთარი", en: "WINTER" },
    nature: { ka: "ბუნება", en: "NATURE" }
};


// ==========================================
// RENDER CARDS
// ==========================================

function renderActivities() {

    const searchTerm = activitySearch.value
        .trim()
        .toLocaleLowerCase(currentLanguage);

    const filteredActivities = activities.filter(activity => {

        const matchesCategory =
            activeFilter === "all" ||
            activity.category === activeFilter;

        const searchableText = [
            activity.name[currentLanguage],
            activity.location[currentLanguage],
            activity.description[currentLanguage],
            categoryNames[activity.category][currentLanguage]
        ].join(" ").toLocaleLowerCase(currentLanguage);

        const matchesSearch = searchableText.includes(searchTerm);

        return matchesCategory && matchesSearch;
    });

    exploreGrid.innerHTML = "";

    resultsCount.textContent =
        `${filteredActivities.length} ${exploreTranslations[currentLanguage].results}`;

    exploreEmpty.hidden = filteredActivities.length !== 0;

    exploreGrid.hidden = filteredActivities.length === 0;

    filteredActivities.forEach(activity => {

        const card = document.createElement("article");
        card.className = "activity-card";

        const image = document.createElement("img");
        image.src = activity.image;
        image.alt = activity.name[currentLanguage];
        image.loading = "lazy";

        const imageContainer = document.createElement("div");
        imageContainer.className = "activity-image";

        const category = document.createElement("span");
        category.className = "activity-category";
        category.textContent =
            categoryNames[activity.category][currentLanguage];

        const level = document.createElement("span");
        level.className = "activity-level";
        level.textContent = activity.level[currentLanguage];

        imageContainer.append(image, category, level);

        const content = document.createElement("div");
        content.className = "activity-content";

        const location = document.createElement("span");
        location.className = "activity-location";
        location.textContent = `📍 ${activity.location[currentLanguage]}`;

        const title = document.createElement("h3");
        title.textContent = activity.name[currentLanguage];

        const description = document.createElement("p");
        description.textContent =
            activity.description[currentLanguage];

        const bottom = document.createElement("div");
        bottom.className = "activity-bottom";

        const duration = document.createElement("span");
        duration.className = "activity-duration";
        duration.textContent =
            `◷ ${activity.duration[currentLanguage]}`;

        const details = document.createElement("button");
        details.className = "activity-details";
        details.textContent =
            exploreTranslations[currentLanguage].details;

        details.addEventListener("click", () => {
            openActivity(activity.id);
        });

        bottom.append(duration, details);

        content.append(location, title, description, bottom);

        card.append(imageContainer, content);

        exploreGrid.appendChild(card);
    });
}


// ==========================================
// FILTERS
// ==========================================

document.querySelectorAll(".explore-filter").forEach(button => {

    button.addEventListener("click", () => {

        activeFilter = button.dataset.filter;

        document.querySelectorAll(".explore-filter")
            .forEach(item => item.classList.remove("active"));

        button.classList.add("active");

        renderActivities();
    });
});


// ==========================================
// SEARCH
// ==========================================

activitySearch.addEventListener("input", renderActivities);

document.getElementById("clearSearch").addEventListener("click", () => {
    activitySearch.value = "";
    renderActivities();
});

document.getElementById("resetExplore").addEventListener("click", () => {

    activeFilter = "all";
    activitySearch.value = "";

    document.querySelectorAll(".explore-filter")
        .forEach(button => {
            button.classList.toggle(
                "active",
                button.dataset.filter === "all"
            );
        });

    renderActivities();
});


// ==========================================
// ACTIVITY MODAL
// ==========================================

function openActivity(id) {

    const activity = activities.find(item => item.id === id);

    if (!activity) return;

    document.getElementById("modalImage").src = activity.image;
    document.getElementById("modalImage").alt =
        activity.name[currentLanguage];

    document.getElementById("modalTitle").textContent =
        activity.name[currentLanguage];

    document.getElementById("modalCategory").textContent =
        categoryNames[activity.category][currentLanguage];

    document.getElementById("modalDescription").textContent =
        activity.description[currentLanguage];

    document.getElementById("modalLocation").textContent =
        activity.location[currentLanguage];

    document.getElementById("modalLevel").textContent =
        `${activity.level[currentLanguage]} · ${activity.duration[currentLanguage]}`;

    document.getElementById("modalSafety").textContent =
        exploreTranslations[currentLanguage].safetyNote;

    activityModal.classList.add("open");
    activityModal.setAttribute("aria-hidden", "false");

    document.body.style.overflow = "hidden";
}

function closeActivity() {

    activityModal.classList.remove("open");
    activityModal.setAttribute("aria-hidden", "true");

    document.body.style.overflow = "";
}

document.getElementById("modalClose")
    .addEventListener("click", closeActivity);

document.getElementById("modalBackdrop")
    .addEventListener("click", closeActivity);

document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
        closeActivity();
    }
});


// ==========================================
// LANGUAGE SWITCHER
// ==========================================

function changeLanguage() {

    currentLanguage = currentLanguage === "ka" ? "en" : "ka";

    document.documentElement.lang = currentLanguage;

    document.querySelectorAll("[data-text]").forEach(element => {

        const key = element.dataset.text;
        const value = exploreTranslations[currentLanguage][key];

        if (!value) return;

        if (["heroTitle", "sectionTitle", "safetyTitle"].includes(key)) {
            element.innerHTML = value;
        } else {
            element.textContent = value;
        }
    });

    activitySearch.placeholder =
        exploreTranslations[currentLanguage].search;

    document.getElementById("languageToggle").textContent =
        currentLanguage === "ka" ? "EN" : "KA";

    renderActivities();

    // Refresh modal if it is open
    if (activityModal.classList.contains("open")) {

        const title = document.getElementById("modalTitle").textContent;

        const activity = activities.find(item =>
            item.name.ka === title || item.name.en === title
        );

        if (activity) openActivity(activity.id);
    }
}

document.getElementById("languageToggle")
    .addEventListener("click", changeLanguage);


// ==========================================
// MOBILE NAVIGATION
// ==========================================

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {

    navLinks.classList.toggle("active");

    menuToggle.textContent =
        navLinks.classList.contains("active") ? "✕" : "☰";
});

document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("active");
        menuToggle.textContent = "☰";

    });
});


// ==========================================
// INITIALIZE
// ==========================================

renderActivities();

console.log("Discover Georgia Explore loaded 🇬🇪");
console.log("Available adventures:", activities.length);
