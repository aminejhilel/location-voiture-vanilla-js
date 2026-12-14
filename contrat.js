class Contrat {
    constructor(numero, client, vehicule, jours) {
        this.numero = numero;
        this.client = client;
        this.vehicule = vehicule;
        this.jours = jours;
        this.prixJour = vehicule.prixJour;
        this.montantHT = vehicule.calculerPrix(jours);
        this.penalite = 0;
        this.termine = false;
    }

    static calculerTVA(montant) {
        return montant * 0.20;
    }

    total() {
        return this.montantHT + Contrat.calculerTVA(this.montantHT) + this.penalite;
    }

    terminer(joursReels) {
        if (joursReels > this.jours) {
            let retard = joursReels - this.jours;
            this.penalite = retard * this.prixJour * 1.5;
        }
        this.termine = true;
        this.vehicule.rendre();
    }

    afficher() {
        let etat = this.termine ? "terminé" : "en cours";
        return `N°${this.numero} : ${this.client.nom}, ${this.vehicule.marque} ${this.vehicule.modele}, ${this.jours} jour(s), ${this.total().toFixed(2)} DH, ${etat}`;
    }

    facture() {
        let lignes = [
            `FACTURE N°${this.numero}`,
            `Client : ${this.client.nom} (${this.client.cin})`,
            `Véhicule : ${this.vehicule.marque} ${this.vehicule.modele} (${this.vehicule.immatriculation})`,
            `Durée prévue : ${this.jours} jour(s)`,
            `Montant HT : ${this.montantHT.toFixed(2)} DH`,
            `TVA 20% : ${Contrat.calculerTVA(this.montantHT).toFixed(2)} DH`,
            `Pénalité de retard : ${this.penalite.toFixed(2)} DH`,
            `TOTAL À PAYER : ${this.total().toFixed(2)} DH`
        ];
        return lignes.join("\n");
    }
}
