// script.js - Fonctions principales

// === SUPPRESSION DU BOUTON "ŒIL" POUR LE MOT DE PASSE ===
// Empêcher l'ajout du bouton œil dans le formulaire admin
(function() {
    // Fonction pour supprimer les boutons œil
    function removePasswordToggles() {
        // Supprimer les boutons œil existants
        const passwordFields = document.querySelectorAll('input[type="password"]');
        passwordFields.forEach(field => {
            // Chercher les boutons œil à côté
            const parent = field.parentElement;
            if (parent && parent.classList.contains('input-group')) {
                const eyeButtons = parent.querySelectorAll('button, .bi-eye, .bi-eye-slash, [onclick*="togglePassword"], [onclick*="showPassword"]');
                eyeButtons.forEach(btn => {
                    btn.style.display = 'none';
                    btn.remove();
                });
            }
            
            // Empêcher le changement de type
            Object.defineProperty(field, 'type', {
                get: () => 'password',
                set: (value) => {
                    if (value !== 'password') {
                        // Ne rien faire, on garde toujours 'password'
                    }
                }
            });
        });
    }
    
    // Exécuter immédiatement et surveiller les changements
    removePasswordToggles();
    setInterval(removePasswordToggles, 500);
    
    // Observer les changements DOM
    const observer = new MutationObserver(removePasswordToggles);
    observer.observe(document.body, { childList: true, subtree: true });
    
    // Supprimer toute fonction togglePassword si elle existe
    if (typeof window.togglePassword === 'function') {
        window.togglePassword = function() {
            console.log('Fonction togglePassword désactivée');
            return false;
        };
    }
    
    // Supprimer toute fonction showPassword si elle existe
    if (typeof window.showPassword === 'function') {
        window.showPassword = function() {
            console.log('Fonction showPassword désactivée');
            return false;
        };
    }
})();
// === FIN DE LA SUPPRESSION ===

// Initialisation au chargement de la page
document.addEventListener('DOMContentLoaded', function() {
    updateStats();
    
    // Afficher les spectacles à la une sur la page d'accueil
    if (document.getElementById('featuredSpectacles')) {
        displayFeaturedSpectacles();
    }
    
    // Afficher tous les spectacles sur la page spectacles
    if (document.getElementById('allSpectacles')) {
        displayAllSpectacles();
    }
    
    // Gérer la page de détails
    const urlParams = new URLSearchParams(window.location.search);
    const spectacleId = urlParams.get('id');
    if (spectacleId && document.getElementById('spectacleDetails')) {
        displaySpectacleDetails(spectacleId);
    }
    
    // Si on est sur la page de test QR code
    if (document.getElementById('testQRCode')) {
        loadTestQRCode();
    }
});

// Mettre à jour les statistiques
function updateStats() {
    const totalTicketsEl = document.getElementById('totalTickets');
    const totalClientsEl = document.getElementById('totalClients');
    
    if (totalTicketsEl) {
        const totalTickets = commandes.reduce((sum, cmd) => sum + cmd.nbPlaces, 0);
        animateCounter(totalTicketsEl, totalTickets);
    }
    
    if (totalClientsEl) {
        animateCounter(totalClientsEl, clients.length);
    }
}

// Animation des compteurs
function animateCounter(element, target) {
    let current = 0;
    const increment = target / 50;
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target;
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current);
        }
    }, 20);
}

// Afficher les spectacles à la une (page d'accueil)
function displayFeaturedSpectacles() {
    const container = document.getElementById('featuredSpectacles');
    if (!container) return;
    
    const featured = getFeaturedSpectacles().slice(0, 3);
    
    container.innerHTML = featured.map(spec => createSpectacleCard(spec)).join('');
}

// Afficher tous les spectacles (page spectacles)
function displayAllSpectacles(filters = {}) {
    const container = document.getElementById('allSpectacles');
    if (!container) return;
    
    const filtered = filterSpectacles(filters);
    
    if (filtered.length === 0) {
        container.innerHTML = `
            <div class="col-12">
                <div class="empty-state">
                    <i class="bi bi-search"></i>
                    <h3>Aucun spectacle trouvé</h3>
                    <p class="text-muted">Essayez de modifier vos critères de recherche</p>
                </div>
            </div>
        `;
        return;
    }
    
    container.innerHTML = filtered.map(spec => createSpectacleCard(spec)).join('');
}

// Créer une carte de spectacle
function createSpectacleCard(spec) {
    return `
        <div class="col-md-4 mb-4">
            <div class="card h-100">
                <img src="${spec.image}" class="card-img-top" alt="${spec.titre}">
                <div class="card-body d-flex flex-column">
                    <h5 class="card-title">${spec.titre}</h5>
                    <p class="card-text flex-grow-1">
                        <i class="bi bi-person-fill text-primary"></i> ${spec.artiste}<br>
                        <i class="bi bi-geo-alt-fill text-danger"></i> ${spec.lieu}, ${spec.ville}<br>
                        <i class="bi bi-calendar-fill text-success"></i> ${formatDate(spec.date)}<br>
                        <small class="text-muted">${spec.genre}</small>
                    </p>
                    <hr>
                    <div class="d-flex justify-content-between align-items-center">
                        <span class="badge badge-custom">${formatPrice(spec.prix)}</span>
                        <a href="reservation.html?id=${spec.id}" class="btn btn-primary btn-sm">
                            Réserver <i class="bi bi-arrow-right"></i>
                        </a>
                    </div>
                </div>
            </div>
        </div>
    `;
}

// Afficher les détails d'un spectacle
function displaySpectacleDetails(id) {
    const spec = getSpectacleById(id);
    if (!spec) {
        window.location.href = 'spectacles.html';
        return;
    }
    
    const container = document.getElementById('spectacleDetails');
    if (!container) return;
    
    container.innerHTML = `
        <div class="row">
            <div class="col-md-6 mb-4">
                <img src="${spec.image}" class="img-fluid rounded shadow" alt="${spec.titre}">
            </div>
            <div class="col-md-6">
                <h2 class="fw-bold mb-3">${spec.titre}</h2>
                <p class="lead text-primary"><i class="bi bi-person-fill"></i> ${spec.artiste}</p>
                
                <div class="mb-4">
                    <span class="badge bg-secondary">${spec.genre}</span>
                </div>
                
                <div class="card mb-4">
                    <div class="card-body">
                        <h5 class="card-title"><i class="bi bi-info-circle"></i> Informations</h5>
                        <hr>
                        <p><i class="bi bi-calendar3"></i> <strong>Date:</strong> ${formatDate(spec.date)}</p>
                        <p><i class="bi bi-clock"></i> <strong>Heure:</strong> ${spec.heure}</p>
                        <p><i class="bi bi-geo-alt-fill"></i> <strong>Lieu:</strong> ${spec.lieu}</p>
                        <p><i class="bi bi-pin-map"></i> <strong>Adresse:</strong> ${spec.adresse}, ${spec.ville}</p>
                        <p><i class="bi bi-people"></i> <strong>Places disponibles:</strong> ${spec.places_disponibles}</p>
                        <p class="mb-0"><i class="bi bi-tag"></i> <strong>Prix:</strong> <span class="text-success fs-4">${formatPrice(spec.prix)}</span></p>
                    </div>
                </div>
                
                <div class="alert alert-info">
                    <i class="bi bi-info-circle-fill"></i> ${spec.description}
                </div>
                
                <a href="reservation.html?id=${spec.id}" class="btn btn-success btn-lg w-100">
                    <i class="bi bi-ticket-perforated"></i> Réserver maintenant
                </a>
            </div>
        </div>
    `;
}

// Gestion des filtres (page spectacles)
function applyFilters() {
    const ville = document.getElementById('filterVille')?.value;
    const genre = document.getElementById('filterGenre')?.value;
    const search = document.getElementById('filterSearch')?.value;
    
    const filters = {};
    if (ville) filters.ville = ville;
    if (genre) filters.genre = genre;
    if (search) filters.search = search;
    
    displayAllSpectacles(filters);
}

function resetFilters() {
    if (document.getElementById('filterVille')) document.getElementById('filterVille').value = '';
    if (document.getElementById('filterGenre')) document.getElementById('filterGenre').value = '';
    if (document.getElementById('filterSearch')) document.getElementById('filterSearch').value = '';
    displayAllSpectacles();
}

// Formulaire de réservation
function initReservationForm() {
    const urlParams = new URLSearchParams(window.location.search);
    const spectacleId = urlParams.get('id');
    
    if (!spectacleId) {
        window.location.href = 'spectacles.html';
        return;
    }
    
    const spec = getSpectacleById(spectacleId);
    if (!spec) {
        window.location.href = 'spectacles.html';
        return;
    }
    
    // Afficher les infos du spectacle
    const infoContainer = document.getElementById('spectacleInfo');
    if (infoContainer) {
        infoContainer.innerHTML = `
            <div class="card">
                <img src="${spec.image}" class="card-img-top" alt="${spec.titre}">
                <div class="card-body">
                    <h5 class="card-title">${spec.titre}</h5>
                    <p class="mb-2"><i class="bi bi-person-fill"></i> ${spec.artiste}</p>
                    <p class="mb-2"><i class="bi bi-calendar3"></i> ${formatDate(spec.date)} à ${spec.heure}</p>
                    <p class="mb-2"><i class="bi bi-geo-alt-fill"></i> ${spec.lieu}, ${spec.ville}</p>
                    <hr>
                    <p class="text-center mb-0">
                        <strong class="text-success fs-4">${formatPrice(spec.prix)}</strong>
                        <small class="text-muted d-block">par place</small>
                    </p>
                </div>
            </div>
        `;
    }
    
    // Mise à jour du prix total
    const nbPlacesInput = document.getElementById('nbPlaces');
    if (nbPlacesInput) {
        nbPlacesInput.addEventListener('input', function() {
            const total = spec.prix * this.value;
            document.getElementById('totalPrice').textContent = formatPrice(total);
        });
    }
    
    // Gérer la soumission du formulaire
    const form = document.getElementById('reservationForm');
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            processReservation(spec);
        });
    }
}

// Traiter la réservation
function processReservation(spec) {
    const clientData = {
        nom: document.getElementById('clientName').value,
        telephone: document.getElementById('clientPhone').value,
        email: document.getElementById('clientEmail').value,
        id: Date.now()
    };
    
    const nbPlaces = parseInt(document.getElementById('nbPlaces').value);
    const paymentMethod = document.querySelector('input[name="payment"]:checked')?.value;
    
    if (!paymentMethod) {
        alert('Veuillez sélectionner un mode de paiement');
        return;
    }
    
    // Vérifier la disponibilité
    if (nbPlaces > spec.places_disponibles) {
        alert(`Désolé, seulement ${spec.places_disponibles} places disponibles`);
        return;
    }
    
    // Créer la commande
    const commande = {
        id: Date.now(),
        client: clientData,
        spectacle: spec,
        nbPlaces: nbPlaces,
        prixTotal: spec.prix * nbPlaces,
        paymentMethod: paymentMethod,
        date: new Date().toISOString(),
        statut: 'confirmé',
        billetId: 'BILLET-' + Math.random().toString(36).substr(2, 9).toUpperCase()
    };
    
    // Sauvegarder
    commandes.push(commande);
    saveToStorage('commandes', commandes);
    
    // Sauvegarder le client s'il est nouveau
    if (!clients.find(c => c.telephone === clientData.telephone)) {
        clients.push(clientData);
        saveToStorage('clients', clients);
    }
    
    // Rediriger vers la confirmation
    window.location.href = `confirmation.html?id=${commande.id}`;
}

// Afficher la confirmation
function displayConfirmation() {
    const urlParams = new URLSearchParams(window.location.search);
    const commandeId = parseInt(urlParams.get('id'));
    
    const commande = commandes.find(c => c.id === commandeId);
    
    if (!commande) {
        window.location.href = 'index.html';
        return;
    }
    
    const container = document.getElementById('confirmationDetails');
    if (!container) return;
    
    container.innerHTML = `
        <div class="text-center mb-5">
            <i class="bi bi-check-circle-fill text-success" style="font-size: 100px;"></i>
            <h2 class="mt-4 text-success fw-bold">Réservation Confirmée !</h2>
            <p class="lead">Votre paiement via <strong>${commande.paymentMethod.toUpperCase()}</strong> a été traité avec succès.</p>
        </div>
        
        <div class="row justify-content-center">
            <div class="col-md-8">
                <div class="ticket-card">
                    <h3 class="mb-4"><i class="bi bi-ticket-detailed"></i> Votre Billet</h3>
                    <div class="row">
                        <div class="col-md-6">
                            <p><strong>ID Billet:</strong><br>${commande.billetId}</p>
                            <p><strong>Spectacle:</strong><br>${commande.spectacle.titre}</p>
                            <p><strong>Artiste:</strong><br>${commande.spectacle.artiste}</p>
                            <p><strong>Date:</strong><br>${formatDate(commande.spectacle.date)}</p>
                            <p><strong>Heure:</strong><br>${commande.spectacle.heure}</p>
                        </div>
                        <div class="col-md-6">
                            <p><strong>Lieu:</strong><br>${commande.spectacle.lieu}</p>
                            <p><strong>Adresse:</strong><br>${commande.spectacle.adresse}, ${commande.spectacle.ville}</p>
                            <p><strong>Client:</strong><br>${commande.client.nom}</p>
                            <p><strong>Places:</strong><br>${commande.nbPlaces}</p>
                            <p><strong>Total payé:</strong><br><span class="fs-4">${formatPrice(commande.prixTotal)}</span></p>
                        </div>
                    </div>
                </div>
                
                <div class="alert alert-info mt-4">
                    <i class="bi bi-info-circle-fill"></i> 
                    Un SMS de confirmation a été envoyé au <strong>${commande.client.telephone}</strong>
                </div>
                
                <div class="d-flex gap-3 mt-4">
                    <button class="btn btn-primary flex-fill" onclick="downloadTicket('${commande.billetId}')">
                        <i class="bi bi-download"></i> Télécharger le billet
                    </button>
                    <button class="btn btn-success flex-fill" onclick="printTicketDirect('${commande.billetId}')">
                        <i class="bi bi-printer"></i> Imprimer
                    </button>
                    <a href="index.html" class="btn btn-outline-primary flex-fill">
                        <i class="bi bi-house"></i> Accueil
                    </a>
                </div>
            </div>
        </div>
    `;
}

// FONCTIONS QR CODE
// =================

// Fonction pour générer les données du QR code
function generateQRCodeData(commande) {
    const qrData = {
        id: commande.billetId,
        client: commande.client.nom,
        telephone: commande.client.telephone,
        email: commande.client.email || '',
        spectacle: commande.spectacle.titre,
        artiste: commande.spectacle.artiste,
        date: commande.spectacle.date,
        heure: commande.spectacle.heure,
        lieu: commande.spectacle.lieu,
        ville: commande.spectacle.ville,
        adresse: commande.spectacle.adresse,
        places: commande.nbPlaces,
        prix: commande.prixTotal,
        paiement: commande.paymentMethod,
        statut: commande.statut || 'confirmé',
        dateReservation: commande.date,
        version: "1.0"
    };
    
    return JSON.stringify(qrData);
}

// Fonction pour obtenir l'URL du QR code (API Google Charts)
function getQRCodeUrl(commande) {
    const qrData = generateQRCodeData(commande);
    // API QR Code de Google Charts
    return `https://chart.googleapis.com/chart?cht=qr&chs=250x250&chl=${encodeURIComponent(qrData)}&choe=UTF-8&chld=H|0`;
}

// Fonction alternative pour générer QR code (API goqr.me)
function getQRCodeUrlAlternative(commande) {
    const qrData = generateQRCodeData(commande);
    return `https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=${encodeURIComponent(qrData)}`;
}

// Télécharger le billet avec QR code
function downloadTicket(billetId) {
    const commande = commandes.find(c => c.billetId === billetId);
    if (!commande) {
        alert('Billet introuvable');
        return;
    }
    
    // Proposer les options
    const choix = confirm('Choisissez une option:\n\nOK = Imprimer le billet\nAnnuler = Télécharger en fichier texte');
    
    if (choix) {
        // Imprimer
        printTicket(commande);
    } else {
        // Télécharger en texte
        const ticketContent = `
╔═══════════════════════════════════════════════════╗
║        BILLETS MAURITANIE - TICKET OFFICIEL      ║
╚═══════════════════════════════════════════════════╝

ID BILLET: ${commande.billetId}
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

SPECTACLE: ${commande.spectacle.titre}
ARTISTE: ${commande.spectacle.artiste}
DATE: ${formatDate(commande.spectacle.date)}
HEURE: ${commande.spectacle.heure}
LIEU: ${commande.spectacle.lieu}
ADRESSE: ${commande.spectacle.adresse}, ${commande.spectacle.ville}

CLIENT: ${commande.client.nom}
TÉLÉPHONE: ${commande.client.telephone}
NOMBRE DE PLACES: ${commande.nbPlaces}
PRIX TOTAL: ${formatPrice(commande.prixTotal)}

PAIEMENT: ${commande.paymentMethod.toUpperCase()}
DATE DE RÉSERVATION: ${new Date(commande.date).toLocaleDateString('fr-FR')}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
SCANNEZ LE QR CODE À L'ENTRÉE
Contact: +222 26 75 99 77 |
Email: contact@billets-mr.com
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Merci d'avoir choisi Billets Mauritanie !
        `;
        
        const blob = new Blob([ticketContent], { type: 'text/plain;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `billet_${billetId}.txt`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    }
}

// Imprimer le billet avec QR code fonctionnel
function printTicket(commande) {
    // Générer l'URL du QR code
    const qrCodeUrl = getQRCodeUrl(commande);
    
    const printWindow = window.open('', '', 'height=600,width=800');
    printWindow.document.write(`
        <html>
        <head>
            <title>Billet - ${commande.billetId}</title>
            <style>
                @page { size: A4; margin: 20mm; }
                body { 
                    font-family: Arial, sans-serif; 
                    padding: 20px;
                    background: white;
                }
                .ticket { 
                    border: 3px solid #006233; 
                    padding: 30px; 
                    border-radius: 10px;
                    max-width: 700px;
                    margin: 0 auto;
                    box-shadow: 0 0 20px rgba(0,0,0,0.1);
                }
                .header { 
                    text-align: center; 
                    border-bottom: 2px dashed #ccc; 
                    padding-bottom: 20px; 
                    margin-bottom: 20px;
                    background: linear-gradient(90deg, #006233 0%, #008844 100%);
                    color: white;
                    padding: 30px;
                    margin: -30px -30px 20px -30px;
                    border-radius: 7px 7px 0 0;
                }
                .header h1 { margin: 0 0 10px 0; font-size: 28px; }
                .header h2 { margin: 0; font-size: 22px; font-weight: normal; }
                .header p { margin: 10px 0 0 0; opacity: 0.9; }
                .content-grid {
                    display: grid;
                    grid-template-columns: 2fr 1fr;
                    gap: 20px;
                    margin: 20px 0;
                }
                .info-section {
                    display: grid;
                    grid-template-columns: 1fr 1fr;
                    gap: 15px;
                }
                .info { 
                    padding: 10px;
                    background: #f8f9fa;
                    border-radius: 5px;
                }
                .info strong { 
                    color: #006233; 
                    display: block;
                    margin-bottom: 5px;
                    font-size: 12px;
                }
                .info-value { 
                    color: #333; 
                    font-size: 14px;
                }
                .qr-section {
                    text-align: center;
                    border: 2px solid #006233;
                    padding: 15px;
                    border-radius: 10px;
                    background: white;
                }
                .qr-section img {
                    width: 180px;
                    height: 180px;
                    margin-bottom: 10px;
                }
                .qr-label {
                    font-size: 11px;
                    color: #666;
                    margin-top: 5px;
                }
                .footer { 
                    border-top: 2px dashed #ccc; 
                    padding-top: 20px; 
                    margin-top: 20px; 
                    text-align: center;
                    color: #666;
                }
                .total-price {
                    background: #FFD700;
                    color: #006233;
                    padding: 15px;
                    border-radius: 5px;
                    text-align: center;
                    font-size: 24px;
                    font-weight: bold;
                    margin: 20px 0;
                    grid-column: 1 / -1;
                }
                .scan-instruction {
                    background: #e8f5e9;
                    border: 2px solid #4caf50;
                    padding: 10px;
                    border-radius: 5px;
                    margin: 10px 0;
                    text-align: center;
                    font-size: 12px;
                    color: #2e7d32;
                }
                @media print {
                    body { padding: 0; }
                    .ticket { box-shadow: none; }
                    .no-print { display: none !important; }
                }
            </style>
        </head>
        <body>
            <div class="ticket">
                <div class="header">
                    <h1>🎭 BILLETS MAURITANIE</h1>
                    <h2>${commande.spectacle.titre}</h2>
                    <p>ID: <strong>${commande.billetId}</strong></p>
                </div>
                
                <div class="content-grid">
                    <div class="info-section">
                        <div class="info">
                            <strong>👤 CLIENT</strong>
                            <div class="info-value">${commande.client.nom}</div>
                        </div>
                        <div class="info">
                            <strong>📱 TÉLÉPHONE</strong>
                            <div class="info-value">${commande.client.telephone}</div>
                        </div>
                        <div class="info">
                            <strong>🎤 ARTISTE</strong>
                            <div class="info-value">${commande.spectacle.artiste}</div>
                        </div>
                        <div class="info">
                            <strong>📅 DATE</strong>
                            <div class="info-value">${formatDate(commande.spectacle.date)}</div>
                        </div>
                        <div class="info">
                            <strong>🕐 HEURE</strong>
                            <div class="info-value">${commande.spectacle.heure}</div>
                        </div>
                        <div class="info">
                            <strong>🎫 PLACES</strong>
                            <div class="info-value">${commande.nbPlaces} place(s)</div>
                        </div>
                        <div class="info" style="grid-column: 1 / -1;">
                            <strong>📍 LIEU</strong>
                            <div class="info-value">${commande.spectacle.lieu}</div>
                            <div class="info-value" style="font-size: 12px; color: #666;">${commande.spectacle.adresse}, ${commande.spectacle.ville}</div>
                        </div>
                    </div>
                    
                    <div class="qr-section">
                        <div style="font-weight: bold; color: #006233; margin-bottom: 10px;">SCANNEZ CE CODE</div>
                        <img src="${qrCodeUrl}" alt="QR Code" onerror="this.src='https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=ERROR-QR-NOT-GENERATED'" />
                        <div class="qr-label">📱 Scannez pour vérifier le billet</div>
                        <div class="qr-label" style="font-size: 10px; margin-top: 5px;">
                            ID: ${commande.billetId}
                        </div>
                    </div>
                </div>

                <div class="total-price">
                    TOTAL: ${formatPrice(commande.prixTotal)}
                </div>

                <div class="scan-instruction">
                    ✅ <strong>Scannez ce QR Code</strong> à l'entrée pour validation
                </div>

                <div class="footer">
                    <p><strong>⚠️ Présentez ce billet à l'entrée</strong></p>
                    <p>📞 Contact: +222 26 75 99 77 | 📧 contact@billets-mr.com</p>
                    <p style="font-size: 12px; margin-top: 10px;">
                        Billet réservé le ${new Date(commande.date).toLocaleDateString('fr-FR')}<br>
                        Paiement: ${commande.paymentMethod.toUpperCase()}
                    </p>
                    <p style="font-size: 11px; color: #999; margin-top: 5px;">
                        Ce QR code contient toutes les informations du billet
                    </p>
                </div>
            </div>
            
            <div class="no-print" style="text-align: center; margin-top: 20px; padding: 20px;">
                <button onclick="window.print()" style="padding: 10px 20px; background: #006233; color: white; border: none; border-radius: 5px; cursor: pointer;">
                    🖨️ Imprimer le billet
                </button>
                <button onclick="window.close()" style="padding: 10px 20px; background: #dc3545; color: white; border: none; border-radius: 5px; cursor: pointer; margin-left: 10px;">
                    ❌ Fermer
                </button>
            </div>
            
            <script>
                window.onload = function() {
                    setTimeout(function() {
                        window.print();
                    }, 1000);
                }
                
                // Si le QR code ne charge pas, réessayer avec une API alternative
                document.querySelector('img[alt="QR Code"]').onerror = function() {
                    this.src = 'https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=' + encodeURIComponent('${JSON.stringify(commande)}');
                };
            </script>
        </body>
        </html>
    `);
    printWindow.document.close();
}

// Sélectionner un mode de paiement
function selectPayment(method) {
    document.querySelectorAll('.payment-option').forEach(opt => {
        opt.classList.remove('selected');
    });
    event.currentTarget.classList.add('selected');
    const radio = event.currentTarget.querySelector('input[type="radio"]');
    if (radio) radio.checked = true;
}

// Imprimer directement sans choix
function printTicketDirect(billetId) {
    const commande = commandes.find(c => c.billetId === billetId);
    if (!commande) {
        alert('Billet introuvable');
        return;
    }
    printTicket(commande);
}

// Charger un QR code de test
function loadTestQRCode() {
    const testCommande = {
        billetId: "BILLET-Y1COB558K",
        client: {
            nom: "Abdellahi Ely",
            telephone: "+222 36 43 16 19",
            email: "abdellahi.ely@example.com"
        },
        spectacle: {
            titre: "Festival Nomades",
            artiste: "Collectif d'artistes mauritaniens",
            date: "2025-01-20",
            heure: "18:00",
            lieu: "Stade Olympique",
            ville: "Nouakchott",
            adresse: "Boulevard de l'Indépendance"
        },
        nbPlaces: 1,
        prixTotal: 5000,
        paymentMethod: "bankily",
        statut: "confirmé",
        date: "2025-01-15T10:30:00.000Z"
    };
    
    const qrCodeUrl = getQRCodeUrl(testCommande);
    document.getElementById('testQRCode').innerHTML = `
        <div class="test-ticket">
            <h2>🎫 Billet de Test - QR Code Fonctionnel</h2>
            <div class="qr-display">
                <img src="${qrCodeUrl}" alt="QR Code de test" style="width: 250px; height: 250px;">
                <p><strong>Scannez ce code avec l'application Scanner</strong></p>
            </div>
            <div class="ticket-info">
                <h3>Festival Nomades</h3>
                <p><strong>ID:</strong> ${testCommande.billetId}</p>
                <p><strong>Client:</strong> ${testCommande.client.nom}</p>
                <p><strong>Téléphone:</strong> ${testCommande.client.telephone}</p>
                <p><strong>Date:</strong> ${formatDate(testCommande.spectacle.date)}</p>
                <p><strong>Heure:</strong> ${testCommande.spectacle.heure}</p>
                <p><strong>Lieu:</strong> ${testCommande.spectacle.lieu}, ${testCommande.spectacle.ville}</p>
                <p><strong>Total:</strong> ${formatPrice(testCommande.prixTotal)}</p>
            </div>
            <div class="instructions">
                <h4>Comment tester :</h4>
                <ol>
                    <li>Ouvrez la page <strong>scanner.html</strong> dans un autre onglet</li>
                    <li>Cliquez sur "Démarrer le scanner"</li>
                    <li>Scannez ce QR code avec votre caméra</li>
                    <li>Les informations du billet devraient s'afficher automatiquement</li>
                </ol>
                <button onclick="printTestTicket()" class="btn btn-primary">
                    <i class="bi bi-printer"></i> Imprimer ce billet de test
                </button>
            </div>
        </div>
    `;
}

// Imprimer le billet de test
function printTestTicket() {
    const testCommande = {
        billetId: "BILLET-Y1COB558K",
        client: {
            nom: "Abdellahi Ely",
            telephone: "+222 36 43 16 19",
            email: "abdellahi.ely@example.com"
        },
        spectacle: {
            titre: "Festival Nomades",
            artiste: "Collectif d'artistes mauritaniens",
            date: "2025-01-20",
            heure: "18:00",
            lieu: "Stade Olympique",
            ville: "Nouakchott",
            adresse: "Boulevard de l'Indépendance"
        },
        nbPlaces: 1,
        prixTotal: 5000,
        paymentMethod: "bankily",
        statut: "confirmé",
        date: "2025-01-15T10:30:00.000Z"
    };
    
    printTicket(testCommande);
}