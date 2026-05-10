export type Lucrare = {
    slug: string;
    title: string;
    category: string;
    material: string;
    year: number;
    excerpt: string;
    description: string[];
    cover: string;
    gallery: string[];
    tags: string[];
};

export const LUCRARI: Lucrare[] = [
    {
        slug: "masa-sufragerie-nuc",
        title: "Masă Sufragerie Nuc",
        category: "Mobilă la comandă",
        material: "Nuc românesc",
        year: 2024,
        excerpt:
            "Masă de sufragerie din lemn masiv de nuc, cu blat dintr-o singură piesă și picioare îmbinate prin coadă de rândunică.",
        description: [
            "Masa este executată manual din nuc românesc selecționat, uscat natural timp de doi ani.",
            "Blatul, dintr-o singură scândură, păstrează muchia naturală a copacului — o declarație discretă a originii materialului.",
            "Finisajul este realizat cu uleiuri vegetale și ceară de albine, fără solvenți, pentru o suprafață caldă și sigură.",
        ],
        cover: "https://images.unsplash.com/photo-1592078615290-033ee584e267?q=80&w=2000&auto=format&fit=crop",
        gallery: [
            "https://images.unsplash.com/photo-1540569014015-19a7be504e3a?q=80&w=2000&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1611486212557-88be5ff6f941?q=80&w=2000&auto=format&fit=crop",
        ],
        tags: ["nuc", "sufragerie", "manual"],
    },
    {
        slug: "scaun-sculptat-stejar",
        title: "Scaun Sculptat Stejar",
        category: "Mobilă la comandă",
        material: "Stejar masiv",
        year: 2024,
        excerpt:
            "Scaun sculptat manual, cu spătarul curbat prin abur și șezut conturat anatomic.",
        description: [
            "Construit integral din stejar masiv, cu îmbinări tradiționale fără cuie sau șuruburi.",
            "Spătarul este curbat prin tehnica aburirii lemnului, păstrând rezistența fibrelor.",
            "Șezutul este sculptat manual cu dalta, urmând conturul natural al corpului.",
        ],
        cover: "https://images.unsplash.com/photo-1611486212557-88be5ff6f941?q=80&w=2000&auto=format&fit=crop",
        gallery: [
            "https://images.unsplash.com/photo-1592078615290-033ee584e267?q=80&w=2000&auto=format&fit=crop",
        ],
        tags: ["stejar", "scaun", "sculptură"],
    },
    {
        slug: "imbinare-coada-randunica",
        title: "Îmbinare Coadă de Rândunică",
        category: "Detaliu meșteșug",
        material: "Frasin",
        year: 2024,
        excerpt:
            "Studiu pe îmbinarea tradițională coadă de rândunică, executată manual cu fierăstrăul japonez.",
        description: [
            "Îmbinarea coadă de rândunică este unul dintre cele mai vechi semne ale meșteșugului tâmplarului.",
            "Această variantă este executată manual, fără șabloane, cu fierăstrăul și dalta.",
            "Toleranțele sunt sub 0.1 mm — îmbinarea ține fără adeziv, doar prin geometrie.",
        ],
        cover: "https://images.unsplash.com/photo-1605380598177-d68f7051a221?q=80&w=2000&auto=format&fit=crop",
        gallery: [],
        tags: ["îmbinare", "frasin", "tradițional"],
    },
    {
        slug: "atelier-in-actiune",
        title: "Atelierul în Acțiune",
        category: "Atelier",
        material: "Mixt",
        year: 2024,
        excerpt:
            "O privire în atelierul nostru — uneltele, lemnul, lumina și ritmul lucrului manual.",
        description: [
            "Atelierul este locul unde fiecare proiect prinde formă, de la prima schiță până la ultimul strat de ceară.",
            "Folosim deopotrivă unelte manuale tradiționale și mașini moderne pentru precizie.",
            "Lumina naturală și ordinea uneltelor fac parte din identitatea atelierului.",
        ],
        cover: "https://images.unsplash.com/photo-1540569014015-19a7be504e3a?q=80&w=2000&auto=format&fit=crop",
        gallery: [
            "https://images.unsplash.com/photo-1533090161767-e6ffed986c88?q=80&w=2000&auto=format&fit=crop",
        ],
        tags: ["atelier", "process"],
    },
    {
        slug: "biblioteca-frasin-integrata",
        title: "Bibliotecă Frasin Integrată",
        category: "Mobilă la comandă",
        material: "Frasin",
        year: 2023,
        excerpt:
            "Bibliotecă din frasin masiv, integrată pe tot peretele, cu rafturi reglabile și iluminat ascuns.",
        description: [
            "Frasinul a fost ales pentru contrastul fibrelor și stabilitatea în timp.",
            "Rafturile sunt reglabile pe înălțime, fără elemente metalice vizibile.",
            "Iluminatul este integrat în partea superioară a fiecărui raft.",
        ],
        cover: "https://images.unsplash.com/photo-1533090161767-e6ffed986c88?q=80&w=2000&auto=format&fit=crop",
        gallery: [],
        tags: ["frasin", "bibliotecă", "integrat"],
    },
    {
        slug: "restaurare-scrin-secol-xix",
        title: "Restaurare Scrin Secol XIX",
        category: "Restaurare",
        material: "Cireș",
        year: 2023,
        excerpt:
            "Restaurarea unui scrin din lemn de cireș, cu păstrarea pe cât posibil a patinei originale.",
        description: [
            "Scrinul a fost adus în atelier cu mai multe încheieturi desfăcute și o pierdere parțială a finisajului.",
            "Am recondiționat structura cu adezivi reversibili, păstrând lemnul original acolo unde a fost posibil.",
            "Finisajul final este o ceară naturală care conservă patina autentică a piesei.",
        ],
        cover: "https://images.unsplash.com/photo-1611486212557-88be5ff6f941?q=80&w=2000&auto=format&fit=crop",
        gallery: [],
        tags: ["restaurare", "cireș", "patrimoniu"],
    },
];
