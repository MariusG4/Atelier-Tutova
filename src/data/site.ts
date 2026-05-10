export const SITE = {
    name: "Atelier Tutova",
    title: "Atelier Tutova | Meșteșug în Lemn",
    description:
        "Atelier Tutova — atelier de tâmplărie din lemn masiv. Mobilier la comandă, restaurare și îmbinări tradiționale, executate manual cu respect pentru fibră și detalii.",
    url: "https://ateliertutova.ro",
    locale: "ro_RO",
    lang: "ro",
    author: "Atelier Tutova",
    keywords: [
        "atelier tâmplărie",
        "mobilier lemn masiv",
        "tâmplar București",
        "mobilă la comandă",
        "restaurare mobilier",
        "îmbinări tradiționale",
        "lemn masiv",
        "meșteșug",
        "atelier tutova",
    ],
    email: "salut@ateliertutova.ro",
    phone: "+40 700 000 000",
    phoneHref: "tel:+40700000000",
    address: {
        street: "Strada Lemnarilor Nr. 14",
        locality: "București",
        region: "București",
        postalCode: "010000",
        country: "România",
        countryCode: "RO",
    },
    social: {
        instagram: "https://www.instagram.com/",
        facebook: "https://www.facebook.com/",
    },
    ogImage: "/og-default.svg",
} as const;

export const NAV_LINKS = [
    { href: "/lucrari", label: "Lucrări" },
    { href: "/proces", label: "Proces" },
    { href: "/jurnal", label: "Jurnal" },
] as const;
