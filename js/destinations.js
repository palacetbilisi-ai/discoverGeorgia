
// ======================================
// DISCOVER GEORGIA - DESTINATIONS
// ======================================

let currentLanguage = "ka";
let activeCategory = "all";
let searchQuery = "";
let selectedDestination = null;

const grid = document.getElementById("destinationGrid");
const searchInput = document.getElementById("searchInput");
const filterButtons = document.querySelectorAll(".filter-btn");

const modal = document.getElementById("destinationModal");
const modalImage = document.getElementById("modalImage");
const modalTitle = document.getElementById("modalTitle");
const modalRegion = document.getElementById("modalRegion");
const modalDescription = document.getElementById("modalDescription");

const translations = {
    ka: {
        home: "მთავარი",
        destinations: "ადგილები",
        culture: "კულტურა",
        explore: "აღმოაჩინე",
        hidden: "საგანძური",
        about: "ჩვენ შესახებ",
        plan: "დაგეგმე მოგზაურობა ↗",
        eyebrow: "✦ აღმოაჩინე საქართველო",
        title: 'აღმოაჩინე შენი<br><span>შემდეგი თავგადასავალი.</span>',
        subtitle: "მთებიდან ზღვის სანაპირომდე — საქართველო სავსეა ადგილებით, რომლებიც უნდა აღმოაჩინო.",
        placesFound: "განსაკუთრებული მიმართულება",
        collection: "აღმოაჩინე საქართველოს სილამაზე",
        exploreTitle: 'საქართველოს <span>აღმოჩენა</span>',
        favorites: "რჩეულები",
        searchPlaceholder: "მოძებნე ქალაქი, რეგიონი ან ადგილი...",
        searchHint: "ძებნა",
        all: "ყველა ადგილი",
        mountains: "🏔️ მთები",
        nature: "🌿 ბუნება",
        cities: "🏛️ ქალაქები",
        history: "🏰 ისტორია",
        coast: "🌊 ზღვა",
        results: "ნაჩვენებია",
        places: "მიმართულება",
        exploreButton: "დეტალურად ნახვა ↗",
        emptyTitle: "ვერაფერი მოიძებნა",
        emptyText: "სცადე სხვა საძიებო სიტყვა ან კატეგორია.",
        reset: "ფილტრების გასუფთავება",
        addFavorite: "♡ რჩეულებში დამატება",
        removeFavorite: "♥ რჩეულებიდან წაშლა",
        bannerLabel: "შენი შემდეგი მოგზაურობა",
        bannerTitle: "საქართველო გელოდება.",
        bannerText: "დაგეგმე შენი დაუვიწყარი მოგზაურობა დღესვე.",
        bannerButton: "დაგეგმე მოგზაურობა ↗",
        footerText: "აღმოაჩინე საქართველო. შეიგრძენი მისი სილამაზე.",
        close: "დახურვა"
    },

    en: {
        home: "Home",
        destinations: "Destinations",
        culture: "Culture",
        explore: "Explore",
        hidden: "Hidden Gems",
        about: "About Us",
        plan: "Plan Your Trip ↗",
        eyebrow: "✦ DISCOVER GEORGIA",
        title: 'Discover your<br><span>next adventure.</span>',
        subtitle: "From the mountains to the seaside, Georgia is full of places waiting to be discovered.",
        placesFound: "Amazing destinations",
        collection: "EXPLORE THE BEAUTY OF GEORGIA",
        exploreTitle: 'Discover <span>Georgia</span>',
        favorites: "Favorites",
        searchPlaceholder: "Search for a city, region or destination...",
        searchHint: "SEARCH",
        all: "All Places",
        mountains: "🏔️ Mountains",
        nature: "🌿 Nature",
        cities: "🏛️ Cities",
        history: "🏰 History",
        coast: "🌊 Coast",
        results: "Showing",
        places: "destinations",
        exploreButton: "Explore Details ↗",
        emptyTitle: "No results found",
        emptyText: "Try another search term or category.",
        reset: "Clear Filters",
        addFavorite: "♡ Add to Favorites",
        removeFavorite: "♥ Remove from Favorites",
        bannerLabel: "YOUR NEXT JOURNEY",
        bannerTitle: "Georgia is waiting for you.",
        bannerText: "Plan your unforgettable journey today.",
        bannerButton: "Plan Your Trip ↗",
        footerText: "Discover Georgia. Experience its beauty.",
        close: "Close"
    }
};


// ======================================
// FAVORITES
// ======================================

function getFavorites() {
    return JSON.parse(localStorage.getItem("georgiaFavorites")) || [];
}

function saveFavorites(favorites) {
    localStorage.setItem("georgiaFavorites", JSON.stringify(favorites));
}

function toggleFavorite(id) {
    let favorites = getFavorites();

    if (favorites.includes(id)) {
        favorites = favorites.filter(item => item !== id);
    } else {
        favorites.push(id);
    }

    saveFavorites(favorites);
    renderDestinations();
    updateFavoriteCount();

    if (selectedDestination) {
        updateModalFavorite();
    }
}

function updateFavoriteCount() {
    document.getElementById("favoriteCount").textContent =
        getFavorites().length;
}


// ======================================
// CATEGORY LABELS
// ======================================

function getCategoryName(category) {
    const labels = {
        ka: {
            mountains: "მთები",
            nature: "ბუნება",
            cities: "ქალაქები",
            history: "ისტორია",
            coast: "ზღვა"
        },
        en: {
            mountains: "MOUNTAINS",
            nature: "NATURE",
            cities: "CITIES",
            history: "HISTORY",
            coast: "COAST"
        }
    };

    return labels[currentLanguage][category];
}


// ======================================
// RENDER DESTINATIONS
// ======================================

function renderDestinations() {
    const favorites = getFavorites();

    const filtered = destinations.filter(place => {
        const categoryMatch =
            activeCategory === "all" ||
            place.category === activeCategory;

        const searchText = (
            place.name.ka + " " +
            place.name.en + " " +
            place.region.ka + " " +
            place.region.en + " " +
            place.description.ka + " " +
            place.description.en
        ).toLowerCase();

        const searchMatch =
            searchText.includes(searchQuery.toLowerCase());

        return categoryMatch && searchMatch;
    });

    grid.innerHTML = "";

    filtered.forEach((place, index) => {
        const isFavorite = favorites.includes(place.id);

        const card = document.createElement("article");
        card.className = "place-card";

        card.innerHTML = `
            <div class="place-image">
                <img
                    src="${place.image}"
                    alt="${place.name[currentLanguage]}"
                    loading="lazy"
                >

                <span class="place-category">
                    ${getCategoryName(place.category)}
                </span>

                <button
                    class="favorite-btn ${isFavorite ? "is-favorite" : ""}"
                    data-favorite="${place.id}"
                    aria-label="Toggle favorite"
                    title="${isFavorite ? "Remove favorite" : "Add favorite"}"
                >
                    ${isFavorite ? "♥" : "♡"}
                </button>
            </div>

            <div class="place-details">
                <span class="place-region">
                    ${place.region[currentLanguage]}
                </span>

                <h3>${place.name[currentLanguage]}</h3>

                <p>${place.description[currentLanguage]}</p>

                <div class="place-bottom">
                    <span class="place-number">
                        ${String(index + 1).padStart(2, "0")} / 12
                    </span>

                    <button
                        class="place-explore"
                        data-details="${place.id}"
                    >
                        ${translations[currentLanguage].exploreButton}
                    </button>
                </div>
            </div>
        `;

        grid.appendChild(card);
    });

    document.getElementById("totalCount").textContent =
        destinations.length;

    document.getElementById("resultsText").textContent =
        `${translations[currentLanguage].results} ${filtered.length} ${translations[currentLanguage].places}`;

    document.getElementById("emptyState").hidden =
        filtered.length !== 0;

    updateFavoriteCount();
}


// ======================================
// SEARCH
// ======================================

searchInput.addEventListener("input", event => {
    searchQuery = event.target.value.trim();
    renderDestinations();
});


// ======================================
// FILTERS
// ======================================

filterButtons.forEach(button => {
    button.addEventListener("click", () => {
        activeCategory = button.dataset.category;

        filterButtons.forEach(item => {
            item.classList.remove("active");
        });

        button.classList.add("active");

        renderDestinations();
    });
});


// ======================================
// CARD BUTTONS
// ======================================

grid.addEventListener("click", event => {
    const favoriteButton = event.target.closest("[data-favorite]");
    const detailsButton = event.target.closest("[data-details]");

    if (favoriteButton) {
        toggleFavorite(Number(favoriteButton.dataset.favorite));
    }

    if (detailsButton) {
        openDestination(Number(detailsButton.dataset.details));
    }
});


// ======================================
// DESTINATION MODAL
// ======================================

function openDestination(id) {
    const place = destinations.find(item => item.id === id);

    if (!place) return;

    selectedDestination = place;

    modalImage.src = place.image;
    modalImage.alt = place.name[currentLanguage];

    modalTitle.textContent = place.name[currentLanguage];
    modalRegion.textContent =
        place.region[currentLanguage] + " • " +
        getCategoryName(place.category);

    modalDescription.textContent =
        place.description[currentLanguage];

    updateModalFavorite();

    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
}

function closeModal() {
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    selectedDestination = null;
}

function updateModalFavorite() {
    if (!selectedDestination) return;

    const isFavorite =
        getFavorites().includes(selectedDestination.id);

    const button = document.getElementById("modalFavorite");

    button.textContent = isFavorite
        ? translations[currentLanguage].removeFavorite
        : translations[currentLanguage].addFavorite;
}

document.getElementById("modalClose")
    .addEventListener("click", closeModal);

document.getElementById("modalBackdrop")
    .addEventListener("click", closeModal);

document.addEventListener("keydown", event => {
    if (event.key === "Escape") closeModal();
});

document.getElementById("modalFavorite")
    .addEventListener("click", () => {
        if (selectedDestination) {
            toggleFavorite(selectedDestination.id);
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

        if (key === "title" || key === "exploreTitle") {
            element.innerHTML = translations[currentLanguage][key];
        } else {
            element.textContent = translations[currentLanguage][key];
        }
    });

    document.querySelectorAll("[data-placeholder]").forEach(element => {
        const key = element.dataset.placeholder;

        element.placeholder = translations[currentLanguage][key];
    });

    document.getElementById("languageToggle").textContent =
        currentLanguage === "ka" ? "EN" : "KA";

    filterButtons.forEach(button => {
        const key = button.dataset.text;
        button.textContent = translations[currentLanguage][key];
    });

    if (selectedDestination) {
        const selectedId = selectedDestination.id;
        openDestination(selectedId);
    }

    renderDestinations();
}

document.getElementById("languageToggle")
    .addEventListener("click", changeLanguage);


// ======================================
// RESET FILTERS
// ======================================

document.getElementById("resetFilters")
    .addEventListener("click", () => {
        activeCategory = "all";
        searchQuery = "";
        searchInput.value = "";

        filterButtons.forEach(button => {
            button.classList.toggle(
                "active",
                button.dataset.category === "all"
            );
        });

        renderDestinations();
    });


// ======================================
// MOBILE MENU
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


// ======================================
// INITIALIZE
// ======================================

renderDestinations();
console.log("Discover Georgia Destinations loaded 🇬🇪");
