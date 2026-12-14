class Client {
    constructor(cin, nom, age, telephone) {
        this.cin = cin;
        this.nom = nom;
        this.age = age;
        this.telephone = telephone;
    }

    afficher() {
        return `${this.cin} : ${this.nom}, ${this.age} ans, tél. ${this.telephone}`;
    }
}
