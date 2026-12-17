// Primitive datatypes

// 7 types : String , Number, Boolean, null, undefined, Symbol, Bigint
const score = 100
const scoreValue = 100.3

const isLoggedIn = false
const outsideTemp = null
let userEmail;
const id = Symbol('123')
const anotherId = Symbol('123')
console.log(id === anotherId);
const bigNumber = 44940440000409494n



// Reference (Non primitive)
// # 3 types : Array, Objects, Functions

const heros = ["Shaktiman", "naagraj", "doga"];
let myObj  = {
    name : "Ishant",
    age : 22,
}
const myfunction  = function() {
    console.log("Hello World");

}

console.log(typeof heros);
