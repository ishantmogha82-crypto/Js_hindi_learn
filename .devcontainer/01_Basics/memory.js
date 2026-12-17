// 2 types of memory : 1. Stack(primitive) 2. Heap(Non-primitive)
let MyName = "Ishant Mogha"
let anothername = MyName
anothername = "Vishal"
// console.log(MyName);
// console.log(anothername);


let user = {
    email : "ishntmoghsvbj",
    upi: "user@ybl"
}
let user1 = user
user.email = "Rsjputtbgbkn"
console.log(user.email);
console.log(user1.email);



