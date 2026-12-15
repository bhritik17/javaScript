class Bike{
    #name;
    #average;

    constructor(bikeName,bikeAverage){
        this.#name = bikeName;
        this.#average = bikeAverage;
    }

    set name(bikeName){
        this.#name = bikeName;
    }

    set average(bikeAverage){
        this.#average = bikeAverage;
    }

    get name(){
        return this.#name;
    }

    get average(){
        return this.#average;
    }
}

const bike = new Bike();

bike.name = "Guerrilla 450";
bike.average = 40;

console.log(bike.name);
console.log(bike.average);





