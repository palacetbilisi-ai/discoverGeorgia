
// ======================================
// DISCOVER GEORGIA - CULTURE
// ======================================

let currentLanguage = "ka";

const cultureData = {
    dance: {
        ka: {
            title: "ქართული ტრადიციული ცეკვა",
            tag: "ხელოვნება",
            description: "ქართული ცეკვა საქართველოს კულტურული მემკვიდრეობის ერთ-ერთი გამორჩეული ნაწილია. სხვადასხვა კუთხეს თავისი საცეკვაო სტილი აქვს. მაგალითად, ხორუმი, აჭარული, მთიულური და ქართული კლასიკური ცეკვა. მოცეკვავეების მოძრაობები გამოხატავს სიმამაცეს, ღირსებას, სიყვარულსა და თავისუფლებას."
        },
        en: {
            title: "Traditional Georgian Dance",
            tag: "ART",
            description: "Georgian dance is an important part of the country's cultural heritage. Different regions have their own styles, including Khorumi, Acharuli and Mtiuluri. The movements express courage, dignity, love and freedom."
        }
    },

    music: {
        ka: {
            title: "ქართული მრავალხმიანი სიმღერა",
            tag: "მუსიკა",
            description: "ქართული მრავალხმიანი სიმღერა გამორჩეული მუსიკალური ტრადიციაა. იგი სხვადასხვა ხმას აერთიანებს და საქართველოს სხვადასხვა კუთხეში განსხვავებული ფორმებით გვხვდება. 2001 წელს იუნესკომ ქართული მრავალხმიანი სიმღერა კაცობრიობის ზეპირი და არამატერიალური მემკვიდრეობის შედევრად აღიარა."
        },
        en: {
            title: "Georgian Polyphonic Singing",
            tag: "MUSIC",
            description: "Georgian polyphonic singing is a distinctive musical tradition. It combines different vocal parts and varies across the country's regions. UNESCO recognized it as a Masterpiece of the Oral and Intangible Heritage of Humanity in 2001."
        }
    },

    food: {
        ka: {
            title: "ქართული სამზარეულო",
            tag: "გასტრონომია",
            description: "ქართული სამზარეულო მრავალფეროვანი გემოებითა და რეგიონული კერძებით გამოირჩევა. ხაჭაპური, ხინკალი, საცივი, ლობიო და სხვა ტრადიციული კერძები ქართული სუფრის მნიშვნელოვანი ნაწილია. თითოეულ რეგიონს საკუთარი კულინარიული ტრადიციები აქვს."
        },
        en: {
            title: "Georgian Cuisine",
            tag: "GASTRONOMY",
            description: "Georgian cuisine is known for its rich flavors and regional specialties. Khachapuri, khinkali, satsivi and lobio are among its well-known dishes. Every region contributes its own culinary traditions."
        }
    },

    wine: {
        ka: {
            title: "ქართული ღვინის უძველესი ტრადიცია",
            tag: "ტრადიცია",
            description: "საქართველო ღვინის წარმოების ერთ-ერთ უძველეს კერად ითვლება. ქვევრში ღვინის დაყენების ტრადიცია ათასწლეულებს ითვლის. ქვევრი მიწაში ჩაფლული თიხის ჭურჭელია, რომელშიც ღვინო ტრადიციული მეთოდით მზადდება. ეს მეთოდი იუნესკოს არამატერიალური კულტურული მემკვიდრეობის სიაშია შეტანილი."
        },
        en: {
            title: "The Ancient Georgian Wine Tradition",
            tag: "TRADITION",
            description: "Georgia is considered one of the world's oldest wine-producing regions. The traditional Qvevri winemaking method dates back thousands of years. Qvevri are large clay vessels buried underground and used to produce wine. This method is included in UNESCO's Intangible Cultural Heritage list."
        }
    },

    alphabet: {
        ka: {
            title: "ქართული დამწერლობა",
            tag: "ენა",
            description: "ქართული დამწერლობა უნიკალურია. მისი ისტორიული სახეობებია ასომთავრული, ნუსხური და მხედრული. ქართული ანბანი საუკუნეების განმავლობაში ვითარდებოდა და დღესაც საქართველოს კულტურული იდენტობის მნიშვნელოვანი ნაწილია."
        },
        en: {
            title: "The Georgian Alphabet",
            tag: "LANGUAGE",
            description: "The Georgian writing system is unique. Its three historical scripts are Asomtavruli, Nuskhuri and Mkhedruli. The Georgian alphabet has developed over centuries and remains an important part of the country's cultural identity."
        }
    },

    hospitality: {
        ka: {
            title: "ქართული სტუმართმოყვარეობა",
            tag: "ტრადიცია",
            description: "სტუმართმოყვარეობა ქართული კულტურის ერთ-ერთი მნიშვნელოვანი ღირებულებაა. ქართული სუფრა მხოლოდ საჭმელს არ გულისხმობს — იგი ადამიანების შეხვედრის, ურთიერთობისა და ტრადიციების გაზიარების სივრცეა. სუფრას ხშირად თამადა უძღვება და სადღეგრძელოებს წარმოთქვამს."
        },
        en: {
            title: "Georgian Hospitality",
            tag: "TRADITION",
            description: "Hospitality is one of the important values of Georgian culture. A Georgian supra is more than a meal: it is a gathering where people share stories, traditions and meaningful conversations. A toastmaster, known as the Tamada, traditionally leads the feast."
        }
    }
};


// ======================================
// LANGUAGE TRANSLATIONS
// ======================================

const translations = {
    ka: {
        home: "მთავარი",
        destinations: "ადგილები",
        culture: "კულტურა",
        explore: "აღმოაჩინე",
        hidden: "საგანძური",
        about: "ჩვენ შესახებ",
        plan: "დაგეგმე მოგზაურობა ↗",
        eyebrow: "✦ საქართველოს სული",
        heroTitle: 'ტრადიციები, რომლებიც<br><span>ცოცხლობენ საუკუნეებს.</span>',
        heroText: "აღმოაჩინე საქართველოს ისტორია, ხელოვნება, გემოები და უნიკალური ტრადიციები.",
        discoverButton: "აღმოაჩინე კულტურა ↓",
        introLabel: "ჩვენი მემკვიდრეობა",
        introTitle: 'კულტურა, რომელიც <span>გვაერთიანებს.</span>',
        introDescription: "საქართველო უძველესი ისტორიისა და გამორჩეული კულტურული მემკვიდრეობის ქვეყანაა. მისი ტრადიციები თაობიდან თაობას გადაეცემა და დღემდე ინარჩუნებს განსაკუთრებულ მნიშვნელობას.",
        introDescription2: "ქართული სიმღერა, ცეკვა, დამწერლობა, სამზარეულო და სტუმართმოყვარეობა ჩვენი ეროვნული იდენტობის განუყოფელი ნაწილია.",
        imageCaption: "ქართული მემკვიდრეობა",
        categoriesLabel: "აღმოაჩინე ჩვენი კულტურა",
        categoriesTitle: 'საქართველოს <span>კულტურული საგანძური</span>',
        categoriesText: "გაიცანი ის ტრადიციები, რომლებიც საქართველოს განსაკუთრებულს ხდის.",
        danceTag: "ხელოვნება",
        danceTitle: "ქართული ცეკვა",
        danceText: "ენერგია, სიზუსტე და ემოცია — ქართული ცეკვა ჩვენი ეროვნული სიამაყის ნაწილია.",
        musicTag: "მუსიკა",
        musicTitle: "ქართული მრავალხმიანობა",
        musicText: "უნიკალური მრავალხმიანი სიმღერა, რომელიც ქართულ მუსიკალურ მემკვიდრეობას წარმოადგენს.",
        foodTag: "გასტრონომია",
        foodTitle: "ქართული სამზარეულო",
        foodText: "ხაჭაპური, ხინკალი და მრავალფეროვანი კერძები, რომლებიც ქართულ სუფრას ამშვენებს.",
        wineTag: "ტრადიცია",
        wineTitle: "ქართული ღვინის კულტურა",
        wineText: "ქვევრში ღვინის დაყენების უძველესი ტრადიცია საქართველოს კულტურის ნაწილია.",
        alphabetTag: "ენა",
        alphabetTitle: "ქართული დამწერლობა",
        alphabetText: "უნიკალური ანბანი, სამი ისტორიული სახეობით — ასომთავრული, ნუსხური და მხედრული.",
        hospitalityTag: "ტრადიცია",
        hospitalityTitle: "სტუმართმოყვარეობა",
        hospitalityText: "სტუმრის პატივისცემა, ქართული სუფრა და გულითადი მასპინძლობა.",
        readMore: "გაიგე მეტი ↗",
        traditionLabel: "ცოცხალი ტრადიციები",
        traditionTitle: 'ტრადიციები, რომლებიც <span>გვახსოვს.</span>',
        tradition1Title: "რთველი",
        tradition1Text: "ყურძნის კრეფისა და მოსავლის აღების ქართული ტრადიცია.",
        tradition2Title: "ქართული სუფრა",
        tradition2Text: "ურთიერთობის, ტრადიციებისა და სადღეგრძელოების კულტურა.",
        tradition3Title: "ქართული ფოლკლორი",
        tradition3Text: "ხალხური სიმღერები, ცეკვები და ზეპირსიტყვიერება.",
        bannerLabel: "შეიგრძენი საქართველო",
        bannerTitle: "გაიცანი საქართველო მისი კულტურით.",
        bannerText: "ჩვენი ისტორია შენი აღმოჩენის ნაწილია.",
        bannerButton: "აღმოაჩინე საქართველო ↗",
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
        eyebrow: "✦ THE SOUL OF GEORGIA",
        heroTitle: 'Traditions that<br><span>live through centuries.</span>',
        heroText: "Discover Georgia's history, art, flavors and unique traditions.",
        discoverButton: "Discover Culture ↓",
        introLabel: "OUR HERITAGE",
        introTitle: 'A culture that <span>brings us together.</span>',
        introDescription: "Georgia is a country of ancient history and remarkable cultural heritage. Its traditions have been passed down through generations.",
        introDescription2: "Georgian music, dance, writing, cuisine and hospitality are essential parts of our national identity.",
        imageCaption: "GEORGIAN HERITAGE",
        categoriesLabel: "DISCOVER OUR CULTURE",
        categoriesTitle: 'Georgia\'s <span>Cultural Treasures</span>',
        categoriesText: "Discover the traditions that make Georgia special.",
        danceTag: "ART",
        danceTitle: "Georgian Dance",
        danceText: "Energy, precision and emotion — Georgian dance is a source of national pride.",
        musicTag: "MUSIC",
        musicTitle: "Georgian Polyphony",
        musicText: "Unique polyphonic singing that represents Georgian musical heritage.",
        foodTag: "GASTRONOMY",
        foodTitle: "Georgian Cuisine",
        foodText: "Khachapuri, khinkali and a variety of dishes that make Georgian feasts special.",
        wineTag: "TRADITION",
        wineTitle: "Georgian Wine Culture",
        wineText: "The ancient Qvevri winemaking tradition is part of Georgia's cultural heritage.",
        alphabetTag: "LANGUAGE",
        alphabetTitle: "Georgian Writing",
        alphabetText: "A unique alphabet with three historical scripts — Asomtavruli, Nuskhuri and Mkhedruli.",
        hospitalityTag: "TRADITION",
        hospitalityTitle: "Georgian Hospitality",
        hospitalityText: "Respect for guests, traditional feasts and warm hospitality.",
        readMore: "Discover More ↗",
        traditionLabel: "LIVING TRADITIONS",
        traditionTitle: 'Traditions we <span>cherish.</span>',
        tradition1Title: "Rtveli",
        tradition1Text: "The Georgian tradition of grape harvesting.",
        tradition2Title: "Georgian Supra",
        tradition2Text: "A culture of friendship, traditions and toasts.",
        tradition3Title: "Georgian Folklore",
        tradition3Text: "Folk songs, dances and oral traditions.",
        bannerLabel: "EXPERIENCE GEORGIA",
        bannerTitle: "Discover Georgia through its culture.",
        bannerText: "Our history is part of your discovery.",
        bannerButton: "Explore Georgia ↗",
        footerText: "Discover Georgia. Experience its beauty."
    }
};


// ======================================
// OPEN CULTURE DETAILS
// ======================================

const cultureModal = document.getElementById("cultureModal");

function openCulture(topic) {
    const item = cultureData[topic];

    if (!item) return;

    const content = item[currentLanguage];

    document.getElementById("cultureModalTitle").textContent =
        content.title;

    document.getElementById("cultureModalTag").textContent =
        content.tag;

    document.getElementById("cultureModalDescription").textContent =
        content.description;

    const card = document.querySelector(
        `.culture-read[data-topic="${topic}"]`
    );

    const cardImage = card.closest(".culture-card")
        .querySelector("img");

    document.getElementById("cultureModalImage").src =
        cardImage.src;

    document.getElementById("cultureModalImage").alt =
        content.title;

    cultureModal.classList.add("open");
    cultureModal.setAttribute("aria-hidden", "false");

    document.body.style.overflow = "hidden";
}

function closeCultureModal() {
    cultureModal.classList.remove("open");
    cultureModal.setAttribute("aria-hidden", "true");

    document.body.style.overflow = "";
}

document.querySelectorAll(".culture-read").forEach(button => {
    button.addEventListener("click", () => {
        openCulture(button.dataset.topic);
    });
});

document.getElementById("cultureModalClose")
    .addEventListener("click", closeCultureModal);

document.getElementById("cultureBackdrop")
    .addEventListener("click", closeCultureModal);

document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
        closeCultureModal();
    }
});


// ======================================
// LANGUAGE SWITCHER
// ======================================

function changeLanguage() {
    currentLanguage = currentLanguage === "ka" ? "en" : "ka";

    document.documentElement.lang = currentLanguage;

    document.querySelectorAll("[data-text]").forEach(element => {
        const key = element.dataset.text;
        const value = translations[currentLanguage][key];

        if (!value) return;

        if (
            key === "heroTitle" ||
            key === "introTitle" ||
            key === "categoriesTitle" ||
            key === "traditionTitle"
        ) {
            element.innerHTML = value;
        } else {
            element.textContent = value;
        }
    });

    document.getElementById("languageToggle").textContent =
        currentLanguage === "ka" ? "EN" : "KA";

    // Refresh an open modal
    if (cultureModal.classList.contains("open")) {
        const oldTitle = document.getElementById(
            "cultureModalTitle"
        ).textContent;

        const topic = Object.keys(cultureData).find(key =>
            cultureData[key].ka.title === oldTitle ||
            cultureData[key].en.title === oldTitle
        );

        if (topic) openCulture(topic);
    }
}

document.getElementById("languageToggle")
    .addEventListener("click", changeLanguage);


// ======================================
// MOBILE NAVIGATION
// ======================================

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

console.log("Discover Georgia Culture loaded 🇬🇪");
