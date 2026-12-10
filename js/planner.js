
/* ==========================================
   DISCOVER GEORGIA - TRIP PLANNER
========================================== */

let selectedRegion = "kazbegi";
let selectedDays = 1;
let currentLanguage = "ka";
let generatedTrip = null;

const regionData = {
    kazbegi: {
        name: { ka: "ყაზბეგი", en: "Kazbegi" },
        image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1000&q=85",
        places: {
            nature: [
                ["გერგეტის სამება", "Gergeti Trinity Church", "მოინახულე გერგეტის ისტორიული ტაძარი და დატკბი კავკასიონის ხედებით.", "Visit the historic Gergeti Trinity Church and enjoy spectacular Caucasus views."],
                ["დარიალის ხეობა", "Dariali Gorge", "აღმოაჩინე საქართველოს ჩრდილოეთის ულამაზესი ხეობა.", "Discover one of Georgia's most beautiful northern valleys."],
                ["გველეთის ჩანჩქერი", "Gveleti Waterfall", "გაისეირნე ბუნებაში და აღმოაჩინე ჩანჩქერი.", "Enjoy a nature walk and discover a beautiful waterfall."]
            ],
            culture: [
                ["სტეფანწმინდა", "Stepantsminda", "გაიცანი მთის რეგიონის ისტორია და ტრადიციები.", "Discover the history and traditions of the mountain region."],
                ["ადგილობრივი ტრადიციები", "Local Traditions", "შეისწავლე ხევის კულტურა და ადგილობრივი ცხოვრების წესი.", "Learn about Khevi culture and local traditions."]
            ],
            adventure: [
                ["მთის ლაშქრობა", "Mountain Hiking", "გამოიკვლიე კავკასიონის მთის ბილიკები.", "Explore hiking trails in the Caucasus Mountains."]
            ],
            food: [
                ["მთის სამზარეულო", "Mountain Cuisine", "დააგემოვნე ადგილობრივი მთის კერძები.", "Taste traditional mountain cuisine."]
            ],
            history: [
                ["გერგეტის ისტორია", "History of Gergeti", "გაეცანი რეგიონის ისტორიულ ძეგლებს.", "Discover the region's historical landmarks."]
            ],
            relax: [
                ["მთის ხედები", "Mountain Views", "დატკბი მშვიდი გარემოთი და მთის პეიზაჟებით.", "Relax and enjoy peaceful mountain scenery."]
            ]
        }
    },

    svaneti: {
        name: { ka: "სვანეთი", en: "Svaneti" },
        image: "https://images.unsplash.com/photo-1464278533981-50106e6176b1?auto=format&fit=crop&w=1000&q=85",
        places: {
            nature: [
                ["უშგული", "Ushguli", "აღმოაჩინე ევროპის ერთ-ერთი ყველაზე მაღალი მუდმივად დასახლებული სოფელი.", "Discover one of Europe's highest permanently inhabited villages."],
                ["შხარა", "Mount Shkhara", "დაათვალიერე საქართველოს უმაღლესი მწვერვალის ხედები.", "Enjoy views of Georgia's highest mountain."],
                ["მაზერის ჩანჩქერი", "Mazeri Waterfall", "გაისეირნე სვანეთის ულამაზეს ბუნებაში.", "Explore the beautiful nature around Mazeri."]
            ],
            culture: [
                ["სვანური კოშკები", "Svan Towers", "გაიცანი სვანეთის უნიკალური არქიტექტურა.", "Discover Svaneti's unique architecture."],
                ["მესტიის მუზეუმი", "Mestia Museum", "გაეცანი სვანეთის კულტურულ მემკვიდრეობას.", "Explore Svaneti's cultural heritage."]
            ],
            adventure: [
                ["მთის ლაშქრობა", "Mountain Hiking", "გამოიკვლიე სვანეთის ალპური ბილიკები.", "Explore Svaneti's alpine trails."]
            ],
            food: [
                ["კუბდარი", "Kubdari", "დააგემოვნე სვანური ტრადიციული კერძი.", "Taste traditional Svan kubdari."]
            ],
            history: [
                ["სვანური ისტორია", "Svan History", "აღმოაჩინე რეგიონის ისტორიული კოშკები.", "Discover the region's historic towers."]
            ],
            relax: [
                ["მესტიის ხედები", "Mestia Views", "დატკბი მთების ულამაზესი ხედებით.", "Enjoy beautiful mountain views."]
            ]
        }
    },

    kakheti: {
        name: { ka: "კახეთი", en: "Kakheti" },
        image: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=1000&q=85",
        places: {
            nature: [
                ["ლაგოდეხის ნაკრძალი", "Lagodekhi Protected Areas", "აღმოაჩინე ტყეები და ბუნებრივი ბილიკები.", "Discover forests and natural trails."],
                ["გრემის მიდამოები", "Gremi Landscapes", "დაათვალიერე კახეთის ბუნებრივი პეიზაჟები.", "Explore Kakheti's scenic landscapes."]
            ],
            culture: [
                ["სიღნაღი", "Sighnaghi", "გაისეირნე სიყვარულის ქალაქის ქუჩებში.", "Walk through the streets of the City of Love."],
                ["თელავი", "Telavi", "გაეცანი კახეთის კულტურასა და ტრადიციებს.", "Discover Kakheti's culture and traditions."]
            ],
            adventure: [
                ["ველო ტური", "Cycling Tour", "აღმოაჩინე კახეთის სოფლები ველოსიპედით.", "Explore Kakheti's villages by bicycle."]
            ],
            food: [
                ["კახური სამზარეულო", "Kakhetian Cuisine", "დააგემოვნე კახეთის ტრადიციული კერძები.", "Taste traditional Kakhetian cuisine."]
            ],
            history: [
                ["გრემის ციხე", "Gremi Fortress", "აღმოაჩინე კახეთის ისტორიული ძეგლი.", "Discover Kakheti's historic fortress."],
                ["ალავერდის მონასტერი", "Alaverdi Monastery", "გაეცანი რეგიონის ისტორიულ არქიტექტურას.", "Discover the region's historic architecture."]
            ],
            relax: [
                ["სიღნაღის ხედები", "Sighnaghi Views", "დატკბი ალაზნის ველის ხედებით.", "Enjoy views of the Alazani Valley."]
            ]
        }
    },

    adjara: {
        name: { ka: "აჭარა", en: "Adjara" },
        image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1000&q=85",
        places: {
            nature: [
                ["მტირალას ეროვნული პარკი", "Mtirala National Park", "აღმოაჩინე აჭარის მწვანე ტყეები და ჩანჩქერები.", "Discover Adjara's green forests and waterfalls."],
                ["მახუნცეთის ჩანჩქერი", "Makhuntseti Waterfall", "დაათვალიერე ულამაზესი ჩანჩქერი.", "Visit a beautiful waterfall."]
            ],
            culture: [
                ["ბათუმის ძველი ქალაქი", "Old Batumi", "გაისეირნე ბათუმის ისტორიულ ქუჩებში.", "Walk through the historic streets of Batumi."]
            ],
            adventure: [
                ["მთის ბილიკები", "Mountain Trails", "აღმოაჩინე აჭარის მთიანი ბილიკები.", "Explore the mountain trails of Adjara."]
            ],
            food: [
                ["აჭარული სამზარეულო", "Adjarian Cuisine", "დააგემოვნე აჭარული ტრადიციული კერძები.", "Taste traditional Adjarian cuisine."]
            ],
            history: [
                ["გონიოს ციხე", "Gonio Fortress", "გაეცანი რეგიონის უძველეს ისტორიას.", "Discover the region's ancient history."]
            ],
            relax: [
                ["ბათუმის ბულვარი", "Batumi Boulevard", "დაისვენე ზღვის სანაპიროზე.", "Relax by the seaside."]
            ]
        }
    },

    imereti: {
        name: { ka: "იმერეთი", en: "Imereti" },
        image: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1000&q=85",
        places: {
            nature: [
                ["პრომეთეს მღვიმე", "Prometheus Cave", "აღმოაჩინე შთამბეჭდავი მიწისქვეშა სამყარო.", "Discover an impressive underground world."],
                ["ოკაცეს კანიონი", "Okatse Canyon", "დაათვალიერე კანიონის ბუნებრივი სილამაზე.", "Explore the natural beauty of the canyon."]
            ],
            culture: [
                ["ქუთაისი", "Kutaisi", "გაისეირნე საქართველოს ერთ-ერთ უძველეს ქალაქში.", "Explore one of Georgia's oldest cities."]
            ],
            adventure: [
                ["კანიონის ბილიკები", "Canyon Trails", "აღმოაჩინე იმერეთის ბუნებრივი ბილიკები.", "Explore Imereti's natural trails."]
            ],
            food: [
                ["იმერული სამზარეულო", "Imeretian Cuisine", "დააგემოვნე იმერული ტრადიციული კერძები.", "Taste traditional Imeretian dishes."]
            ],
            history: [
                ["ბაგრატის ტაძარი", "Bagrati Cathedral", "დაათვალიერე ქუთაისის ისტორიული ძეგლი.", "Visit Kutaisi's historic landmark."]
            ],
            relax: [
                ["სათაფლია", "Sataplia", "დატკბი ბუნების მშვიდი გარემოთი.", "Enjoy a peaceful natural environment."]
            ]
        }
    },

    tbilisi: {
        name: { ka: "თბილისი", en: "Tbilisi" },
        image: "https://images.unsplash.com/photo-1565008576549-57569a49371d?auto=format&fit=crop&w=1000&q=85",
        places: {
            nature: [
                ["თბილისის ბოტანიკური ბაღი", "Tbilisi Botanical Garden", "აღმოაჩინე ქალაქის მწვანე ოაზისი.", "Discover the city's green oasis."]
            ],
            culture: [
                ["ძველი თბილისი", "Old Tbilisi", "გაისეირნე ძველი ქალაქის ფერად ქუჩებში.", "Walk through the colorful streets of Old Tbilisi."],
                ["აბანოთუბანი", "Abanotubani", "აღმოაჩინე თბილისის ისტორიული უბანი.", "Discover Tbilisi's historic district."]
            ],
            adventure: [
                ["ფუნიკულიორი", "Funicular", "ისიამოვნე ქალაქის ხედებით.", "Enjoy panoramic city views."]
            ],
            food: [
                ["ქართული სამზარეულო", "Georgian Cuisine", "აღმოაჩინე ქართული გასტრონომია.", "Discover Georgian gastronomy."]
            ],
            history: [
                ["ნარიყალას ციხე", "Narikala Fortress", "დაათვალიერე თბილისის ისტორიული ციხესიმაგრე.", "Visit Tbilisi's historic fortress."],
                ["საქართველოს ეროვნული მუზეუმი", "Georgian National Museum", "გაეცანი საქართველოს ისტორიულ საგანძურს.", "Discover Georgia's historical treasures."]
            ],
            relax: [
                ["რიყის პარკი", "Rike Park", "დაისვენე ქალაქის ცენტრში.", "Relax in the city center."]
            ]
        }
    }
};


// ==========================================
// TRANSLATIONS
// ==========================================

const plannerTranslations = {
    ka: {
        eyebrow: "✦ შენი მოგზაურობა აქ იწყება",
        heroTitle: "შენი მოგზაურობა.<br><span>შენი საქართველო.</span>",
        heroDescription: "შექმენი შენი იდეალური მარშრუტი და აღმოაჩინე საქართველოს განსაკუთრებული ადგილები.",
        startButton: "შექმენი შენი მარშრუტი ↓",
        stat1: "უნიკალური მიმართულება",
        stat2: "სამოგზაურო დღე",
        stat3: "შენი არჩევანი",
        sectionLabel: "დაგეგმე შენი მოგზაურობა",
        sectionTitle: "დაგეგმე შენი <span>თავგადასავალი.</span>",
        sectionDescription: "შეავსე რამდენიმე დეტალი და შექმენი შენი პირადი მოგზაურობის გეგმა.",
        regionTitle: "აირჩიე რეგიონი",
        regionDescription: "სად გინდა მოგზაურობა?",
        daysTitle: "რამდენი დღე?",
        daysDescription: "აირჩიე მოგზაურობის ხანგრძლივობა.",
        interestsTitle: "რა გაინტერესებს?",
        interestsDescription: "შეგიძლია რამდენიმე არჩევანი გააკეთო.",
        kazbegi: "ყაზბეგი",
        svaneti: "სვანეთი",
        kakheti: "კახეთი",
        adjara: "აჭარა",
        imereti: "იმერეთი",
        tbilisi: "თბილისი",
        nature: "ბუნება",
        cultureInterest: "კულტურა",
        adventure: "თავგადასავალი",
        food: "გასტრონომია",
        history: "ისტორია",
        relax: "დასვენება",
        generateButton: "შექმენი ჩემი მოგზაურობა",
        previewTag: "შენი შემდეგი მოგზაურობა",
        previewLabel: "მოგზაურობის მიმოხილვა",
        previewCountry: "საქართველო",
        previewNote: "შენი მოგზაურობა შენს ინტერესებზეა მორგებული.",
        day: "დღე",
        days: "დღე",
        resultLabel: "შენი პირადი მარშრუტი",
        resultTitle: "შენი <span>მარშრუტი მზადაა.</span>",
        resultDescription: "აი, როგორ შეგიძლია გაატარო შენი მოგზაურობის დღეები.",
        dayTitle: "დღე",
        saveButton: "შეინახე მოგზაურობა",
        printButton: "ბეჭდვა / PDF",
        saved: "მოგზაურობა წარმატებით შეინახა! ✓",
        error: "აირჩიე მინიმუმ ერთი ინტერესი.",
        bannerLabel: "აღმოაჩინე საქართველო",
        bannerTitle: "საქართველო გელოდება.",
        bannerText: "აღმოაჩინე ახალი ადგილები და შექმენი დაუვიწყარი მოგონებები.",
        bannerButton: "ადგილების აღმოჩენა ↗",
        footerText: "აღმოაჩინე საქართველო. შეიგრძენი მისი სილამაზე.",
        activities: "აქტივობა",
        noActivities: "ამ დღისთვის სხვა ინტერესების აქტივობები ჯერ არ არის შერჩეული."
    },

    en: {
        eyebrow: "✦ YOUR JOURNEY STARTS HERE",
        heroTitle: "Your journey.<br><span>Your Georgia.</span>",
        heroDescription: "Create your ideal itinerary and discover Georgia's extraordinary places.",
        startButton: "Create Your Route ↓",
        stat1: "Unique destinations",
        stat2: "Travel days",
        stat3: "Your choice",
        sectionLabel: "DESIGN YOUR JOURNEY",
        sectionTitle: "Plan your <span>adventure.</span>",
        sectionDescription: "Fill in a few details and create your personal travel plan.",
        regionTitle: "Choose a region",
        regionDescription: "Where would you like to travel?",
        daysTitle: "How many days?",
        daysDescription: "Choose the duration of your trip.",
        interestsTitle: "What interests you?",
        interestsDescription: "You can select multiple interests.",
        kazbegi: "Kazbegi",
        svaneti: "Svaneti",
        kakheti: "Kakheti",
        adjara: "Adjara",
        imereti: "Imereti",
        tbilisi: "Tbilisi",
        nature: "Nature",
        cultureInterest: "Culture",
        adventure: "Adventure",
        food: "Gastronomy",
        history: "History",
        relax: "Relaxation",
        generateButton: "Generate My Trip",
        previewTag: "YOUR NEXT JOURNEY",
        previewLabel: "TRIP OVERVIEW",
        previewCountry: "Georgia",
        previewNote: "Your journey is tailored to your interests.",
        day: "day",
        days: "days",
        resultLabel: "YOUR PERSONAL ITINERARY",
        resultTitle: "Your <span>itinerary is ready.</span>",
        resultDescription: "Here is how you can spend your travel days.",
        dayTitle: "DAY",
        saveButton: "Save My Trip",
        printButton: "Print / PDF",
        saved: "Your trip has been saved successfully! ✓",
        error: "Please select at least one interest.",
        bannerLabel: "DISCOVER GEORGIA",
        bannerTitle: "Georgia is waiting for you.",
        bannerText: "Discover new places and create unforgettable memories.",
        bannerButton: "Explore Destinations ↗",
        footerText: "Discover Georgia. Experience its beauty.",
        activities: "activities",
        noActivities: "No activities for this day match the selected interests yet."
    }
};


// ==========================================
// SELECTORS
// ==========================================

const $ = id => document.getElementById(id);

function t(key) {
    return plannerTranslations[currentLanguage][key];
}


// ==========================================
// REGION SELECTION
// ==========================================

document.querySelectorAll(".region-option").forEach(button => {

    button.addEventListener("click", () => {

        selectedRegion = button.dataset.region;

        document.querySelectorAll(".region-option").forEach(item => {
            item.classList.remove("active");
        });

        button.classList.add("active");

        updatePreview();
    });

});


// ==========================================
// DAYS SELECTION
// ==========================================

document.querySelectorAll(".day-option").forEach(button => {

    button.addEventListener("click", () => {

        selectedDays = Number(button.dataset.days);

        document.querySelectorAll(".day-option").forEach(item => {
            item.classList.remove("active");
        });

        button.classList.add("active");

        updatePreview();
    });

});


// ==========================================
// GET INTERESTS
// ==========================================

function getSelectedInterests() {

    return Array.from(
        document.querySelectorAll(".interest-option input:checked")
    ).map(input => input.value);

}


// ==========================================
// PREVIEW
// ==========================================

function updatePreview() {

    const region = regionData[selectedRegion];

    $("previewRegion").textContent =
        region.name[currentLanguage];

    $("previewImage").src = region.image;

    $("previewDays").textContent =
        `${selectedDays} ${t(selectedDays === 1 ? "day" : "days")}`;

    const interests = getSelectedInterests();

    const interestNames = {
        nature: "nature",
        culture: "cultureInterest",
        adventure: "adventure",
        food: "food",
        history: "history",
        relax: "relax"
    };

    $("previewInterests").textContent =
        interests.map(key => t(interestNames[key])).join(", ") || "—";
}

document.querySelectorAll(".interest-option input").forEach(input => {
    input.addEventListener("change", updatePreview);
});


// ==========================================
// GENERATE ITINERARY
// ==========================================

function generateItinerary() {

    const interests = getSelectedInterests();

    if (interests.length === 0) {
        $("plannerError").textContent = t("error");
        $("plannerError").hidden = false;
        return;
    }

    $("plannerError").hidden = true;

    const region = regionData[selectedRegion];

    const allActivities = interests.flatMap(interest =>
        region.places[interest].map(item => ({
            ka: item[0],
            en: item[1],
            descriptionKa: item[2],
            descriptionEn: item[3],
            interest
        }))
    );

    const itinerary = [];

    for (let i = 0; i < selectedDays; i++) {

        const startIndex = i * 2;

        const first = allActivities[startIndex % allActivities.length];
        const second = allActivities[(startIndex + 1) % allActivities.length];

        itinerary.push({
            day: i + 1,
            activities: [first, second].filter(
                (activity, index, array) =>
                    index === 0 || activity !== array[0]
            )
        });
    }

    generatedTrip = {
        region: selectedRegion,
        days: selectedDays,
        interests: [...interests],
        itinerary,
        createdAt: new Date().toISOString()
    };

    renderItinerary();

    $("generatedSection").hidden = false;

    $("generatedSection").scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
}


// ==========================================
// RENDER ITINERARY
// ==========================================

function renderItinerary() {

    const region = regionData[generatedTrip.region];

    $("itineraryList").innerHTML = "";

    generatedTrip.itinerary.forEach(day => {

        const card = document.createElement("article");
        card.className = "itinerary-day";

        const number = document.createElement("div");
        number.className = "itinerary-day-number";

        const numberStrong = document.createElement("strong");
        numberStrong.textContent = String(day.day).padStart(2, "0");

        const numberLabel = document.createElement("span");
        numberLabel.textContent = t("dayTitle");

        number.append(numberStrong, numberLabel);

        const content = document.createElement("div");
        content.className = "itinerary-day-content";

        const location = document.createElement("span");
        location.className = "itinerary-location";
        location.textContent = "📍 " + region.name[currentLanguage];

        content.appendChild(location);

        day.activities.forEach(activity => {

            const title = document.createElement("h3");
            title.textContent = activity[currentLanguage];

            const description = document.createElement("p");
            description.textContent =
                currentLanguage === "ka"
                    ? activity.descriptionKa
                    : activity.descriptionEn;

            content.append(title, description);
        });

        card.append(number, content);

        $("itineraryList").appendChild(card);
    });
}


// ==========================================
// GENERATE BUTTON
// ==========================================

$("generateTrip").addEventListener("click", generateItinerary);


// ==========================================
// SAVE TRIP
// ==========================================

$("saveTrip").addEventListener("click", () => {

    if (!generatedTrip) return;

    const key = "georgiaSavedTrips";

    let savedTrips = [];

    try {
        savedTrips = JSON.parse(localStorage.getItem(key) || "[]");
        if (!Array.isArray(savedTrips)) savedTrips = [];
    } catch {
        savedTrips = [];
    }

    savedTrips.unshift(generatedTrip);

    localStorage.setItem(
        key,
        JSON.stringify(savedTrips.slice(0, 20))
    );

    $("saveMessage").textContent = t("saved");
});


// ==========================================
// PRINT / PDF
// ==========================================

$("printTrip").addEventListener("click", () => {

    if (!generatedTrip) return;

    window.print();
});


// ==========================================
// LANGUAGE SWITCHER
// ==========================================

function changePlannerLanguage() {

    currentLanguage = currentLanguage === "ka" ? "en" : "ka";

    document.documentElement.lang = currentLanguage;

    document.querySelectorAll("[data-text]").forEach(element => {

        const key = element.dataset.text;
        const value = t(key);

        if (value === undefined) return;

        if (["heroTitle", "sectionTitle", "resultTitle"].includes(key)) {
            element.innerHTML = value;
        } else {
            element.textContent = value;
        }
    });

    $("languageToggle").textContent =
        currentLanguage === "ka" ? "EN" : "KA";

    updatePreview();

    if (generatedTrip) {
        renderItinerary();
    }
}

$("languageToggle").addEventListener("click", changePlannerLanguage);


// ==========================================
// MOBILE NAVIGATION
// ==========================================

$("menuToggle").addEventListener("click", () => {

    $("navLinks").classList.toggle("active");

    $("menuToggle").textContent =
        $("navLinks").classList.contains("active") ? "✕" : "☰";
});

document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", () => {
        $("navLinks").classList.remove("active");
        $("menuToggle").textContent = "☰";
    });

});


// ==========================================
// INITIALIZATION
// ==========================================

updatePreview();

console.log("Discover Georgia Trip Planner loaded!");
console.log("Available regions:", Object.keys(regionData).length);
