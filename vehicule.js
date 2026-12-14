class Vehicule {
    #prixJour = 0;
    #disponible = true;

    constructor(immatriculation, marque, modele, prixJour) {
        this.immatriculation = immatriculation;
        this.marque = marque;
        this.modele = modele;
        this.prixJour = prixJour;
    }

    get prixJour() {
        return this.#prixJour;
    }

    set prixJour(prix) {
        if (Number.isFinite(prix) && prix > 0) {
            this.#prixJour = prix;
        }
    }

    get disponible() {
        return this.#disponible;
    }

    louer() {
        this.#disponible = false;
    }

    rendre() {
        this.#disponible = true;
    }

    calculerPrix(jours) {
        return this.prixJour * jours;
    }

    details() {
        return "Véhicule";
    }

    afficher() {
        let etat = this.disponible ? "disponible" : "loué";
        return `${this.immatriculation} : ${this.marque} ${this.modele} (${this.details()}), ${this.prixJour} DH/jour, ${etat}`;
    }
}

class Voiture extends Vehicule {
    constructor(immatriculation, marque, modele, prixJour, places = 5) {
        super(immatriculation, marque, modele, prixJour);
        this.places = places;
    }

    calculerPrix(jours) {
        let prix = this.prixJour * jours;
        if (jours >= 7) {
            prix = prix * 0.9;
        }
        return prix;
    }

    details() {
        return `Voiture, ${this.places} places`;
    }
}

class Moto extends Vehicule {
    constructor(immatriculation, marque, modele, prixJour, cylindree = 125) {
        super(immatriculation, marque, modele, prixJour);
        this.cylindree = cylindree;
    }

    calculerPrix(jours) {
        let casque = 20;
        return (this.prixJour + casque) * jours;
    }

    details() {
        return `Moto, ${this.cylindree} cm3`;
    }
}
