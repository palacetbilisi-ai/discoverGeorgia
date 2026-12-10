
// ======================================
// DISCOVER GEORGIA - DESTINATION DATABASE
// ======================================

const destinations = [
    {
        id: 1,
        name: { ka: "ყაზბეგი", en: "Kazbegi" },
        region: { ka: "მცხეთა-მთიანეთი", en: "Mtskheta-Mtianeti" },
        category: "mountains",
        description: {
            ka: "კავკასიონის დიდებული მთები, გერგეტის სამება და დაუვიწყარი ხედები.",
            en: "Majestic Caucasus mountains, Gergeti Trinity Church and unforgettable views."
        },
        image: "https://images.unsplash.com/photo-1565008576549-57569a49371d?auto=format&fit=crop&w=900&q=85",
        icon: "🏔️"
    },
    {
        id: 2,
        name: { ka: "თბილისი", en: "Tbilisi" },
        region: { ka: "ქართლი", en: "Kartli" },
        category: "cities",
        description: {
            ka: "ძველი ქალაქის ქუჩები, აივნები, ციხესიმაგრეები და თანამედროვე ცხოვრება.",
            en: "Old town streets, balconies, fortresses and vibrant modern life."
        },
        image: "https://images.unsplash.com/photo-1560096195-4e0b6c5a5f0b?auto=format&fit=crop&w=900&q=85",
        icon: "🏛️"
    },
    {
        id: 3,
        name: { ka: "უშგული", en: "Ushguli" },
        region: { ka: "სვანეთი", en: "Svaneti" },
        category: "history",
        description: {
            ka: "შუა საუკუნეების სვანური კოშკები და შხარას მთის შთამბეჭდავი პეიზაჟი.",
            en: "Medieval Svan towers beneath the impressive Mount Shkhara."
        },
        image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=900&q=85",
        icon: "🏰"
    },
    {
        id: 4,
        name: { ka: "ბათუმი", en: "Batumi" },
        region: { ka: "აჭარა", en: "Adjara" },
        category: "coast",
        description: {
            ka: "შავი ზღვის სანაპირო, ბულვარი და თანამედროვე არქიტექტურა.",
            en: "Black Sea coastline, a beautiful boulevard and modern architecture."
        },
        image: "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=900&q=85",
        icon: "🌊"
    },
    {
        id: 5,
        name: { ka: "მარტვილის კანიონი", en: "Martvili Canyon" },
        region: { ka: "სამეგრელო", en: "Samegrelo" },
        category: "nature",
        description: {
            ka: "ზურმუხტისფერი წყალი, ჩანჩქერები და შთამბეჭდავი კლდეები.",
            en: "Emerald waters, waterfalls and spectacular canyon walls."
        },
        image: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=900&q=85",
        icon: "🌿"
    },
    {
        id: 6,
        name: { ka: "ვარძია", en: "Vardzia" },
        region: { ka: "სამცხე-ჯავახეთი", en: "Samtskhe-Javakheti" },
        category: "history",
        description: {
            ka: "კლდეში ნაკვეთი უძველესი სამონასტრო კომპლექსი.",
            en: "An ancient monastery complex carved into the rock."
        },
        image: "https://images.unsplash.com/photo-1511818966892-d7d671e672a2?auto=format&fit=crop&w=900&q=85",
        icon: "⛪"
    },
    {
        id: 7,
        name: { ka: "ბორჯომი", en: "Borjomi" },
        region: { ka: "სამცხე-ჯავახეთი", en: "Samtskhe-Javakheti" },
        category: "nature",
        description: {
            ka: "მწვანე ტყეები, სუფთა ჰაერი და ცნობილი მინერალური წყალი.",
            en: "Green forests, fresh mountain air and famous mineral water."
        },
        image: "https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=900&q=85",
        icon: "🌲"
    },
    {
        id: 8,
        name: { ka: "სიღნაღი", en: "Sighnaghi" },
        region: { ka: "კახეთი", en: "Kakheti" },
        category: "cities",
        description: {
            ka: "სიყვარულის ქალაქი, ალაზნის ველის ხედები და ისტორიული გალავანი.",
            en: "The City of Love, Alazani Valley views and a historic city wall."
        },
        image: "https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&w=900&q=85",
        icon: "🏘️"
    },
    {
        id: 9,
        name: { ka: "უფლისციხე", en: "Uplistsikhe" },
        region: { ka: "შიდა ქართლი", en: "Shida Kartli" },
        category: "history",
        description: {
            ka: "უძველესი კლდეში ნაკვეთი ქალაქი, რომელიც საქართველოს წარსულს გვიყვება.",
            en: "An ancient rock-hewn town revealing stories of Georgia's past."
        },
        image: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=900&q=85",
        icon: "🪨"
    },
    {
        id: 10,
        name: { ka: "თუშეთი", en: "Tusheti" },
        region: { ka: "კახეთი", en: "Kakheti" },
        category: "mountains",
        description: {
            ka: "მაღალმთიანი სოფლები, ტრადიციული კოშკები და ველური ბუნება.",
            en: "Highland villages, traditional towers and untouched wilderness."
        },
        image: "https://images.unsplash.com/photo-1472396961693-142e6e269027?auto=format&fit=crop&w=900&q=85",
        icon: "⛰️"
    },
    {
        id: 11,
        name: { ka: "ოკაცეს კანიონი", en: "Okatse Canyon" },
        region: { ka: "იმერეთი", en: "Imereti" },
        category: "nature",
        description: {
            ka: "ღრმა კანიონი, საფეხმავლო ბილიკი და ულამაზესი ბუნება.",
            en: "A deep canyon, scenic walking trail and beautiful nature."
        },
        image: "https://images.unsplash.com/photo-1433086966358-54859d0ed716?auto=format&fit=crop&w=900&q=85",
        icon: "🌳"
    },
    {
        id: 12,
        name: { ka: "გონიო", en: "Gonio" },
        region: { ka: "აჭარა", en: "Adjara" },
        category: "coast",
        description: {
            ka: "შავი ზღვის სანაპირო და ისტორიული გონიოს ციხე.",
            en: "Black Sea beaches and the historic Gonio Fortress."
        },
        image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=85",
        icon: "🏖️"
    }
];
