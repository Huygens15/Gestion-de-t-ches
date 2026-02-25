'use strict'
// stockage local des tâches

class storage{
    // Un constructeur pour l'initialisation de l'objet avec le nom de la clé et sa valeur
    constructor(name){
        this.name = name
        this.list = this.get()
    }

    // Une méthode pour récupérer un tableau de valeurs ou par défaut, le créer
    get(){
        if (!localStorage.getItem(this.name)){
            localStorage.setItem(this.name,'[]')
        }
        return JSON.parse(localStorage.getItem(this.name))
    }

    // Ajout d'une nouvelle valeur
    set(value){
        this.list.push(value)
        localStorage.setItem(this.name,JSON.stringify(this.list))
    }

    // Une méthode pour supprimer une valeur du tableau
    remove(value){
        const index = this.list.indexOf(value)
        this.list.splice(index,1)
        localStorage.setItem(this.name,JSON.stringify(this.list))
    }

    // Vider tout le tableau 
    clear(){
        localStorage.removeItem(this.name)
    }
}