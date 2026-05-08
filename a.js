
export class Person {
    constructor(name, age, gender) {
        this.name = name
        this.age = age
        this.gender = gender
    }


    introduce() {
         console.log(`${this.name} ${this.age} ${this.gender}`)
    }
}

const pov = new Person("Anthony", 'male', 23)
pov.introduce()


class Age {
    constructor() {
        this.value = 10
    }
}

const g = new Age()
console.log(g.value)

