class car{
    brand : string;
    speed : number;

constructor(brand : string, speed : number){
    this.brand = brand;
    this.speed = speed;
}
    drive(){
        console.log(`${this.brand} is running in the speed of ${this.speed}`);
    
}
}
const car1 = new car("BMW",120);
car1.drive();