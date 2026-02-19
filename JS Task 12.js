//1.
//Synchronous
console.log("Step 1");
console.log("Step 2");
console.log("Step 3");

// Aysnchronous
console.log("Step 1");

setTimeout(() => {
  console.log("Step 2 (Async)");
}, 2000); 
console.log("Step 3");

//2.
setTimeout(() => {
     console.log("Reached after 2 seconds");
 },2000);

 //3.
let intervalid = setInterval(() => {
    console.log(0);
},1000);
clearInterval(intervalid);

let counter = 0;

const intervalId = setInterval(() => {
  counter++;
  console.log(`Counter: ${counter}`);
}, 1000); 
setTimeout(() => {
  clearInterval(intervalId);
  console.log("Counter stopped.");
}, 5000);

//Task 2
class person{
    constructor (role,name,age){
        this._role = role;
        this._name = name;
        this._age = age;
    }
    display(){
        console.log(`${this._role} Name: ${this._name}`);
         console.log(`${this._role} Age: ${this._name}`);
    }
}
let obj = new person("Father","John",25);
obj.display();

class Person{
    #name = "John";
    display(){
        console.log(this.#name);
    }
}
let stud = new Person();
stud.display();

class Persons{
    static name = "John";
}
console.log(Persons.name);

