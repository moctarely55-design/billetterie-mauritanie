// Base de données des spectacles mauritaniens
const spectacles = [
    {
        id: 1,
        titre: "Noura Mint Seymali en Concert",
        artiste: "Noura Mint Seymali",
        genre: "Musique traditionnelle",
        lieu: "Centre Culturel Français",
        ville: "Nouakchott",
        adresse: "Avenue Gamal Abdel Nasser",
        date: "2025-01-15",
        heure: "20h00",
        prix: 3000,
        places_disponibles: 250,
        image: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400",
        description: "Concert exceptionnel de la diva mauritanienne. Noura Mint Seymali, ambassadrice de la musique maure dans le monde, présente son nouveau répertoire mêlant tradition et modernité.",
        featured: true
    },
    {
        id: 2,
        titre: "Festival Nomades",
        artiste: "Collectif d'artistes mauritaniens",
        genre: "Festival culturel",
        lieu: "Stade Olympique",
        ville: "Nouakchott",
        adresse: "Boulevard de l'Indépendance",
        date: "2025-01-20",
        heure: "18h00",
        prix: 5000,
        places_disponibles: 3000,
        image: "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=400",
        description: "Grand festival célébrant la culture nomade mauritanienne avec des performances musicales, des expositions d'artisanat et des démonstrations équestres.",
        featured: true
    },
    {
        id: 3,
        titre: "Théâtre El Malouma",
        artiste: "Hommage à Dimi Mint Abba",
        genre: "Théâtre musical",
        lieu: "Palais des Congrès",
        ville: "Nouakchott",
        adresse: "Quartier Tevragh Zeina",
        date: "2025-01-25",
        heure: "19h30",
        prix: 4000,
        places_disponibles: 400,
        image: "https://images.unsplash.com/photo-1503095396549-807759245b35?w=400",
        description: "Spectacle hommage à la grande Dimi Mint Abba, icône de la musique mauritanienne. Une soirée émouvante qui retrace sa carrière exceptionnelle.",
        featured: true
    },
    {
        id: 4,
        titre: "Soirée Tidinit Traditionnelle",
        artiste: "Jeich Ould Chighaly",
        genre: "Musique maure",
        lieu: "Hôtel Monotel",
        ville: "Nouakchott",
        adresse: "Avenue Kennedy",
        date: "2025-02-01",
        heure: "21h00",
        prix: 2500,
        places_disponibles: 150,
        image: "https://images.unsplash.com/photo-1511735111819-9a3f7709049c?w=400",
        description: "Soirée intime de musique traditionnelle maure au son du tidinit, la guitare mauritanienne. Une expérience authentique et captivante.",
        featured: false
    },
    {
        id: 5,
        titre: "Concert Rap Mauritanien",
        artiste: "Ewlad Leblad & Invités",
        genre: "Hip-hop mauritanien",
        lieu: "Complexe Sportif",
        ville: "Nouadhibou",
        adresse: "Zone Industrielle",
        date: "2025-02-05",
        heure: "20h30",
        prix: 3500,
        places_disponibles: 500,
        image: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=400",
        description: "Les stars du rap mauritanien se réunissent pour un concert explosif mêlant beats modernes et poésie hassanya.",
        featured: false
    },
    {
        id: 6,
        titre: "Spectacle pour Enfants",
        artiste: "Troupe El Waha",
        genre: "Spectacle familial",
        lieu: "Centre Culturel Arafat",
        ville: "Nouakchott",
        adresse: "Quartier Arafat",
        date: "2025-02-10",
        heure: "16h00",
        prix: 1500,
        places_disponibles: 300,
        image: "https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?w=400",
        description: "Spectacle coloré et interactif pour toute la famille avec contes traditionnels, marionnettes et musique pour enfants.",
        featured: false
    },
    {
        id: 7,
        titre: "Jazz au Sahara",
        artiste: "Mariem Hassan Band",
        genre: "Jazz fusion",
        lieu: "Hôtel Azalaï",
        ville: "Nouakchott",
        adresse: "Route de l'Espoir",
        date: "2025-02-14",
        heure: "21h30",
        prix: 6000,
        places_disponibles: 120,
        image: "https://images.unsplash.com/photo-1415201364774-f6f0bb35f28f?w=400",
        description: "Soirée jazz d'exception fusionnant les sonorités du désert avec le jazz moderne. Une expérience musicale unique.",
        featured: false
    },
    {
        id: 8,
        titre: "Bal Populaire Nouakchottois",
        artiste: "Orchestre National",
        genre: "Musique populaire",
        lieu: "Plage de Nouakchott",
        ville: "Nouakchott",
        adresse: "Corniche Nord",
        date: "2025-02-20",
        heure: "19h00",
        prix: 2000,
        places_disponibles: 1000,
        image: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=400",
        description: "Grande soirée dansante en bord de mer avec l'orchestre national. Ambiance festive garantie sous les étoiles.",
        featured: false
    },
    {
        id: 9,
        titre: "Théâtre Hassanya Moderne",
        artiste: "Compagnie Chinguetti",
        genre: "Théâtre contemporain",
        lieu: "Maison de la Culture",
        ville: "Nouakchott",
        adresse: "Avenue Charles de Gaulle",
        date: "2025-02-25",
        heure: "20h00",
        prix: 2500,
        places_disponibles: 200,
        image: "https://images.unsplash.com/photo-1507676184212-d03ab07a01bf?w=400",
        description: "Pièce de théâtre contemporaine en hassanya abordant les défis de la société mauritanienne moderne avec humour et poésie.",
        featured: false
    },
    {
        id: 10,
        titre: "Festival du Film Mauritanien",
        artiste: "Cinéastes mauritaniens",
        genre: "Projection cinéma",
        lieu: "Centre Culturel Français",
        ville: "Nouadhibou",
        adresse: "Boulevard Maritime",
        date: "2025-03-01",
        heure: "18h30",
        prix: 1000,
        places_disponibles: 180,
        image: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=400",
        description: "Projection de films mauritaniens primés suivie de débats avec les réalisateurs. Découvrez le cinéma mauritanien.",
        featured: false
    },
    {
        id: 11,
        titre: "Concert Baaba Maal",
        artiste: "Baaba Maal (Invité spécial)",
        genre: "World music",
        lieu: "Stade Municipal",
        ville: "Rosso",
        adresse: "Centre-ville",
        date: "2025-03-10",
        heure: "20h00",
        prix: 8000,
        places_disponibles: 2000,
        image: "https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?w=400",
        description: "Concert exceptionnel de la star internationale Baaba Maal en Mauritanie. Un événement musical historique à ne pas manquer.",
        featured: true
    },
    {
        id: 12,
        titre: "Soirée Gnawa Spirituelle",
        artiste: "Groupe Tikoubawen",
        genre: "Musique gnawa",
        lieu: "Centre Culturel Municipal",
        ville: "Kaédi",
        adresse: "Place de la Mosquée",
        date: "2025-03-15",
        heure: "21h00",
        prix: 3000,
        places_disponibles: 250,
        image: "https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?w=400",
        description: "Soirée de musique spirituelle gnawa avec rituels traditionnels et transes mystiques. Une expérience culturelle profonde.",
        featured: false
    }
];

// Villes mauritaniennes
const villes = [
    "Nouakchott",
    "Nouadhibou",
    "Rosso",
    "Kaédi",
    "Kiffa",
    "Atar",
    "Zouérat",
    "Néma"
];

// Genres musicaux
const genres = [
    "Musique traditionnelle",
    "Festival culturel",
    "Théâtre musical",
    "Musique maure",
    "Hip-hop mauritanien",
    "Spectacle familial",
    "Jazz fusion",
    "Musique populaire",
    "Théâtre contemporain",
    "Projection cinéma",
    "World music",
    "Musique gnawa"
];

// Moyens de paiement
const methodesPaiement = [
    {
        id: "bankily",
        nom: "Bankily",
        icon: "bi-phone",
        description: "Paiement mobile rapide et sécurisé"
    },
    {
        id: "masrvi",
        nom: "Masrvi",
        icon: "bi-credit-card",
        description: "Carte bancaire mauritanienne"
    },
    {
        id: "sedad",
        nom: "Sedad",
        icon: "bi-wallet2",
        description: "Portefeuille électronique"
    },
    {
        id: "bimbank",
        nom: "BimBank",
        icon: "bi-bank",
        description: "Transfert bancaire instantané"
    }
];

// Fonctions utilitaires
function formatDate(dateString) {
    const options = { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
    };
    const date = new Date(dateString);
    return date.toLocaleDateString('fr-FR', options);
}

function formatPrice(price) {
    return price.toLocaleString('fr-FR') + ' MRU';
}

function getSpectacleById(id) {
    return spectacles.find(s => s.id === parseInt(id));
}

function getFeaturedSpectacles() {
    return spectacles.filter(s => s.featured);
}

function filterSpectacles(filters) {
    return spectacles.filter(spec => {
        if (filters.ville && spec.ville !== filters.ville) return false;
        if (filters.genre && spec.genre !== filters.genre) return false;
        if (filters.search) {
            const search = filters.search.toLowerCase();
            return spec.titre.toLowerCase().includes(search) ||
                   spec.artiste.toLowerCase().includes(search) ||
                   spec.description.toLowerCase().includes(search);
        }
        return true;
    });
}

// Système de stockage local
function saveToStorage(key, data) {
    try {
        localStorage.setItem(key, JSON.stringify(data));
        return true;
    } catch (e) {
        console.error('Erreur de sauvegarde:', e);
        return false;
    }
}

function loadFromStorage(key, defaultValue = []) {
    try {
        const data = localStorage.getItem(key);
        return data ? JSON.parse(data) : defaultValue;
    } catch (e) {
        console.error('Erreur de chargement:', e);
        return defaultValue;
    }
}

// Initialisation des données
let commandes = loadFromStorage('commandes', []);
let clients = loadFromStorage('clients', []);

// Export pour utilisation dans d'autres fichiers
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        spectacles,
        villes,
        genres,
        methodesPaiement,
        formatDate,
        formatPrice,
        getSpectacleById,
        getFeaturedSpectacles,
        filterSpectacles,
        saveToStorage,
        loadFromStorage,
        commandes,
        clients
    };
}