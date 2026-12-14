class Agence {
    constructor(nom) {
        this.nom = nom;
        this.vehicules = [];
        this.clients = new Map();
        this.contrats = [];
    }

    trouverVehicule(immatriculation) {
        return this.vehicules.find(v => v.immatriculation === immatriculation);
    }

    ajouterVehicule(vehicule) {
        if (this.trouverVehicule(vehicule.immatriculation) !== undefined) {
            return false;
        }
        this.vehicules.push(vehicule);
        return true;
    }

    supprimerVehicule(immatriculation) {
        let indice = this.vehicules.findIndex(v => v.immatriculation === immatriculation);
        if (indice === -1 || !this.vehicules[indice].disponible) {
            return false;
        }
        this.vehicules.splice(indice, 1);
        return true;
    }

    vehiculesDisponibles() {
        return this.vehicules.filter(v => v.disponible);
    }

    rechercherParMarque(marque) {
        return this.vehicules.filter(v => v.marque.toLowerCase() === marque.toLowerCase());
    }

    trierParPrix() {
        return this.vehicules.slice(0, this.vehicules.length).sort((a, b) => a.prixJour - b.prixJour);
    }

    marques() {
        let resultat = new Set();
        for (const v of this.vehicules) {
            resultat.add(v.marque);
        }
        return resultat;
    }

    ajouterClient(client) {
        if (this.clients.has(client.cin)) {
            return false;
        }
        this.clients.set(client.cin, client);
        return true;
    }

    louer(client, vehicule, jours) {
        let contrat = new Contrat(this.contrats.length + 1, client, vehicule, jours);
        vehicule.louer();
        this.contrats.push(contrat);
        return contrat;
    }

    trouverContratEnCours(immatriculation) {
        return this.contrats.find(c => c.vehicule.immatriculation === immatriculation && !c.termine);
    }

    revenuTotal() {
        return this.contrats.filter(c => c.termine).reduce((somme, c) => somme + c.total(), 0);
    }
}
