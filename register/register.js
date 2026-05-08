// const store = []


// let p1 = document.getElementById('p1')


// export class CreateAccount {
//     constructor(store) {
//         this.store = store
//     }

//     Register() {
//         const person = {
//             name, age, gender
//         }

//         this.store.push(person)
//         console.log(this.store)
//     }
// }

// const form = document.getElementById('form')
// const app = new CreateAccount()


// submit.addEventListener('click', e => {
//     e.preventDefault()

//     const name = document.getElementById('name').value
//     const age = document.getElementById('age').value
//     const gender = document.getElementById('gender').value

//     app.Register(name, age, gender)

// })



const store = []

export class CreateAccount {
    constructor(store) {
        this.store = store
    }

    register(name, age, gender) {
        const person = { name, age, gender }

        this.store.push(`Name: ${person.name} Age: ${person.age} Gender: ${person.gender}`)
        console.log(this.store)
        p1.innerHTML = store 
    }
}

const app = new CreateAccount(store)

const submit = document.getElementById('submit')

submit.addEventListener('click', e => {
    e.preventDefault()

    const name = document.getElementById('name').value
    const age = document.getElementById('age').value
    const gender = document.getElementById('gender').value

    app.register(name, age, gender)
})



