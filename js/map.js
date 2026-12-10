
// ===== DISCOVER GEORGIA INTERACTIVE MAP =====

// Create map centered on Georgia
const map = L.map("georgiaMap").setView([42.1, 43.5], 7);

// Add OpenStreetMap tiles
L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution: '&copy; <a href="https://www.openstreetmap.org/">OpenStreetMap</a>'
}).addTo(map);

// Locations in Georgia
const places = [
    {
        name: "თბილისი",
        english: "Tbilisi",
        coords: [41.7151, 44.8271],
        description: "საქართველოს დედაქალაქი, რომელიც ცნობილია ძველი ქალაქით, აბანოებითა და მრავალფეროვანი არქიტექტურით."
    },
    {
        name: "მცხეთა",
        english: "Mtskheta",
        coords: [41.8456, 44.7188],
        description: "საქართველოს ერთ-ერთი უძველესი ქალაქი და მნიშვნელოვანი ისტორიული ცენტრი."
    },
    {
        name: "ყაზბეგი",
        english: "Kazbegi",
        coords: [42.6600, 44.6400],
        description: "მთიანი რეგიონი, რომელიც ცნობილია გერგეტის სამებითა და კავკასიონის ხედებით."
    },
    {
        name: "ქუთაისი",
        english: "Kutaisi",
        coords: [42.2679, 42.6946],
        description: "იმერეთის მთავარი ქალაქი, მდიდარი ისტორიითა და კულტურული ძეგლებით."
    },
    {
        name: "მესტია",
        english: "Mestia",
        coords: [43.0450, 42.7270],
        description: "სვანეთის ცენტრი, ცნობილი შუასაუკუნეების კოშკებითა და მთის ხედებით."
    },
    {
        name: "ბათუმი",
        english: "Batumi",
        coords: [41.6168, 41.6367],
        description: "შავი ზღვის სანაპირო ქალაქი, თავისი ბულვარითა და თანამედროვე არქიტექტურით."
    },
    {
        name: "თელავი",
        english: "Telavi",
        coords: [41.9198, 45.4732],
        description: "კახეთის ისტორიული ქალაქი, რომელიც ცნობილია ვენახებითა და მეღვინეობით."
    },
    {
        name: "ახალციხე",
        english: "Akhaltsikhe",
        coords: [41.6390, 42.9826],
        description: "სამცხე-ჯავახეთის ქალაქი, სადაც მდებარეობს ისტორიული რაბათის ციხე."
    },
    {
        name: "გორი",
        english: "Gori",
        coords: [41.9842, 44.1087],
        description: "შიდა ქართლის ქალაქი, რომელიც ცნობილია ისტორიული გორის ციხით."
    },
    {
        name: "სიღნაღი",
        english: "Sighnaghi",
        coords: [41.6200, 45.9210],
        description: "კახეთის ულამაზესი ქალაქი, რომელიც ცნობილია ძველი ქუჩებითა და ალაზნის ველის ხედებით."
    }
];

// Add markers to map
places.forEach(place => {

    const marker = L.marker(place.coords).addTo(map);

    marker.bindPopup(`
        <div class="map-popup">
            <h3>${place.name}</h3>
            <p>${place.description}</p>
            <strong>${place.english}</strong>
        </div>
    `);

});

// Add a button to return to Georgia view
const resetButton = L.control({ position: "topright" });

resetButton.onAdd = function () {
    const button = L.DomUtil.create("button", "map-reset");

    button.innerHTML = "⌖ საქართველოს ხედვა";

    button.onclick = function () {
        map.setView([42.1, 43.5], 7);
    };

    L.DomEvent.disableClickPropagation(button);

    return button;
};

resetButton.addTo(map);
