
// ======================================
// DISCOVER GEORGIA - FAVORITES
// ======================================

let language = "ka";
let selectedFavorite = null;

const grid = document.getElementById("favoritesGrid");
const emptyState = document.getElementById("favoritesEmpty");

const translations = {
    ka: {
        home: "მთავარი",
        destinations: "ადგილები",
        culture: "კულტურა",
        explore: "აღმოაჩინე",
        hidden: "საგანძური",
        about: "ჩვენ შესახებ",
        plan: "დაგეგმე მოგზაურობა ↗",
        eyebrow: "✦ შენი პირადი კოლექცია",
        title: 'შენი საყვარელი <span>ადგილები.</span>',
        subtitle: "შეინახე ადგილები, რომლებიც მოგზაურობისას აუცილებლად უნდა აღმოაჩინო.",
        savedPlaces: "შენახული ადგილი",
        collection: "შენი კოლექცია",
        heading: 'ჩემი <span>რჩეულები</span>',
        discover: "+ ახალი ადგილების აღმოჩენა",
        emptyTitle: "ჯერ არაფერი შეგინახავს",
        emptyText: "აღმოაჩინე საქართველოს ულამაზესი ადგილები და დაამატე ისინი რჩეულებში.",
        emptyButton: "ადგილების აღმოჩენა ↗",
        exploreButton: "დეტალურად ნახვა ↗",
        remove: "წაშლა",
        confirm: "ნამდვილად გსურს ამ ადგილის წაშლა რჩეულებიდან?",
        bannerLabel: "შენი შემდეგი მოგზაურობა",
        bannerTitle: "შენი თავგადასავალი აქ იწყება.",
        bannerText: "საქართველო სავსეა დაუვიწყარი ადგილებით.",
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
        eyebrow: "✦ YOUR PERSONAL COLLECTION",
        title: 'Your favorite <span>places.</span>',
        subtitle: "Save the places you want to discover on your next journey.",
        savedPlaces: "Saved places",
        collection: "YOUR COLLECTION",
        heading: 'My <span>Favorites</span>',
        discover: "+ Discover new places",
        emptyTitle: "Your collection is empty",
        emptyText: "Explore the beautiful destinations of Georgia and save your favorites.",
        emptyButton: "Explore Destinations ↗",
        exploreButton: "Explore Details ↗",
        remove: "Remove",
        confirm: "Are you sure you want to remove this destination?",
        bannerLabel: "YOUR NEXT JOURNEY",
        bannerTitle: "Your adventure starts here.",
        bannerText: "Georgia is full of unforgettable places.",
        bannerButton: "Plan Your Trip ↗",
        footerText: "Discover Georgia. Experience its beauty."
    }
};


// ======================================
// LOCAL STORAGE
// ======================================

function getFavorites() {
    try {
        const saved = JSON.parse(
            localStorage.getItem("georgiaFavorites") || "[]"
        );

        return Array.isArray(saved) ? saved : [];
    } catch (error) {
        console.error("Favorites storage error:", error);
        return [];
    }
}

function saveFavorites(favorites) {
    localStorage.setItem(
        "georgiaFavorites",
        JSON.stringify(favorites)
    );
}


// ======================================
// RENDER FAVORITES
// ======================================

function renderFavorites() {
    const favoriteIds = getFavorites();

    const favoritePlaces = destinations.filter(place =>
        favoriteIds.includes(place.id)
    );

    grid.innerHTML = "";

    document.getElementById("favoritesTotal").textContent =
        favoritePlaces.length;

    emptyState.hidden = favoritePlaces.length !== 0;

    favoritePlaces.forEach((place, index) => {
        const card = document.createElement("article");

        card.className = "place-card";

        const categoryNames = {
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

        card.innerHTML = `
            <div class="place-image">
                <img
                    src="${place.image}"
                    alt="${place.name[language]}"
                    loading="lazy"
                >

                <span class="place-category">
                    ${categoryNames[language][place.category]}
                </span>

                <button
                    class="favorite-btn is-favorite"
                    data-remove="${place.id}"
                    aria-label="Remove from favorites"
                    title="Remove from favorites"
                >
                    ♥
                </button>
            </div>

            <div class="place-details">
                <span class="place-region">
                    ${place.region[language]}
                </span>

                <h3>${place.name[language]}</h3>

                <p>${place.description[language]}</p>

                <div class="place-bottom">
                    <span class="place-number">
                        ${String(index + 1).padStart(2, "0")}
                    </span>

                    <button
                        class="place-explore"
                        data-details="${place.id}"
                    >
                        ${translations[language].exploreButton}
                    </button>
                </div>
            </div>
        `;

        grid.appendChild(card);
    });
}


// ======================================
// REMOVE FAVORITE
// ======================================

function removeFavorite(id) {
    const updated = getFavorites().filter(item => item !== id);

    saveFavorites(updated);

    if (selectedFavorite && selectedFavorite.id === id) {
        closeModal();
    }

    renderFavorites();
}

grid.addEventListener("click", event => {
    const removeButton = event.target.closest("[data-remove]");
    const detailsButton = event.target.closest("[data-details]");

    if (removeButton) {
        const id = Number(removeButton.dataset.remove);

        if (confirm(translations[language].confirm)) {
            removeFavorite(id);
        }
    }

    if (detailsButton) {
        openFavorite(Number(detailsButton.dataset.details));
    }
});


// ======================================
// MODAL
// ======================================

function openFavorite(id) {
    const place = destinations.find(item => item.id === id);

    if (!place) return;

    selectedFavorite = place;

    document.getElementById("favoriteModalImage").src = place.image;
    document.getElementById("favoriteModalImage").alt =
        place.name[language];

    document.getElementById("favoriteModalTitle").textContent =
        place.name[language];

    document.getElementById("favoriteModalRegion").textContent =
        place.region[language];

    document.getElementById("favoriteModalDescription").textContent =
        place.description[language];

    document.getElementById("removeFromModal").textContent =
        language === "ka" ? "♥ რჩეულებიდან წაშლა" : "♥ Remove from Favorites";

    const modal = document.getElementById("favoriteModal");

    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");

    document.body.style.overflow = "hidden";
}

function closeModal() {
    const modal = document.getElementById("favoriteModal");

    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");

    document.body.style.overflow = "";

    selectedFavorite = null;
}

document.getElementById("favoriteModalClose")
    .addEventListener("click", closeModal);

document.getElementById("favoriteBackdrop")
    .addEventListener("click", closeModal);

document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
        closeModal();
    }
});

document.getElementById("removeFromModal")
    .addEventListener("click", () => {
        if (selectedFavorite) {
            const id = selectedFavorite.id;

            if (confirm(translations[language].confirm)) {
                removeFavorite(id);
            }
        }
    });


// ======================================
// LANGUAGE SWITCHER
// ======================================

function changeLanguage() {
    language = language === "ka" ? "en" : "ka";

    document.documentElement.lang = language;

    document.querySelectorAll("[data-text]").forEach(element => {
        const key = element.dataset.text;
        const value = translations[language][key];

        if (value) {
            if (key === "title" || key === "heading") {
                element.innerHTML = value;
            } else {
                element.textContent = value;
            }
        }
    });

    document.getElementById("languageToggle").textContent =
        language === "ka" ? "EN" : "KA";

    renderFavorites();

    if (selectedFavorite) {
        openFavorite(selectedFavorite.id);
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


// ======================================
// INITIALIZE
// ======================================

renderFavorites();

console.log("Discover Georgia Favorites loaded 🇬🇪");
