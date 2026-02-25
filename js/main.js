'use strict'

// DOM sélection
const input = document.getElementById('input')
const add = document.getElementById('add')
const clear = document.getElementById('clear')
const url = document.getElementById('url')
const load = document.getElementById('load')
const list = document.getElementById('list')

// instance pour la clé tasks
const stockage = new storage('tasks')

// Récupération du tableau des tâches qui existent déjà ou vide
const tasks = stockage.list

// Fonction permettant d'ajouter des tâches au DOM avec option de suppression auquel un évenement est attaché
function taskToDOM (task){
    // On vérifie le type de l'élement et qu'elle n'est pas vide
    if (typeof task === 'string' && task){
        const li = document.createElement('li')
        const remove = document.createElement('button')

        li.textContent = task
        remove.textContent = 'Effacer'

        remove.addEventListener('click', () => {
            const value = remove.parentNode.firstChild.textContent
            stockage.remove(value)
            list.removeChild(remove.parentNode)
        })

        li.appendChild(remove)
        list.insertBefore(li, list.firstChild)

        return true
    }
    return false
}

// On ajoute chaque tâche à la liste non-ordonnée
tasks.forEach(task => taskToDOM(task));

// for (let i = 0; i < tasks.length; i++) {
//     taskToDOM(tasks[i])
// }


// fonction permettant de gérer l'ajout de nouvelles tâches avec le boutton add et la touche entrée
function newTask (){
    if (stockage.list.indexOf(input.value) === -1 && taskToDOM(input.value)){
        stockage.set(input.value)
        input.value = ""
    }
    input.focus()
}

add.addEventListener('click', newTask)
input.addEventListener('keydown', e =>{
    if (e.key === 'Enter') {
        newTask()
    }
})

// On efface toutes les tâches déjà enrgistrées
clear.addEventListener('click', () => {
    stockage.clear()
    list.innerHTML = ''
})

// Chargement des tâches 
load.addEventListener('click', ()=>{
    
})












/*
class User {
    constructor (name,email){
        this.name = name
        this.email = email
    }

    info(){
        return `Nom: ${this.name}\nEmail : ${this.email}`
    }
}

class Admin extends User {
    constructor(name,email){
        super(name,email)
        this.statut = "Admin"
    }

    info(){
        return `${super(this.info())}\n statut:${this.statut}`
    }
}

const chadrac = new User()
const huygens = new Admin()
*/













// boucle des tableaux
// tableau.forEach(element => {
//     console.log(element) 
// }); // permet d'itérer des éléments d'un tableau 
/*
for (const element of tableau) {
    console.log(element)
} // on peut l'utiliser sur les objets | permet de faire un listing de tous les éléments itérables
*/


// list.style.background = 'red'


// création d'un objet
// const Person= {
//     nom : 'chadrac',
//     mail: 'chadrach@gmail.com',
//     age : 27
// }