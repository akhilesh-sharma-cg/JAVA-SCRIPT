//Q1py////
// let book={
//     title:"rich date poor date",
//     author:"akhilesh",
//     pages:400
// }

//Q2//
// let o={
//     string:"HEllo world",
//     bumber:565,
//     value:true
// }
////////Q3///////////////
// let o={
//     string:"HEllo world",
//     bumber:565,
//     value:true,
//     arr:[10,20,30,1,0,54],
//     nasted:{
//         bumber:565,

//     },

// }
// console.log(o)
///////////////Q4///
// const person = {
//     name: "Akhilesh",       // String
//     age: 20,                // Number
//     isStudent: true,        // Boolean
//     skills: ["HTML", "CSS", "JavaScript"], // Array

//     address: {              // Nested Object
//         city: "Kalol",
//         country: "India"
//     },

//     greet: function() {     // Method
//         return "Hello, Welcome!";
//     }
// };

// console.log(person.greet());
// console.log(person)
////////////////////////////////////////////////////////////SECTION 2////////////////////////////
// const student={
//     name:"akhilesh sharma",
//     age:20,
//     city:"Delhi"
// }

// const product={
//     name:"Vimel",
//     price:525,
//     availability:844,
// }
// console.log(product)

// const student={
//     name:"akhilesh sharma",
//     age:454,

// }
// console.log(student)
// const data={
//     age:20,
// }

// const car={
//     brand:"maruti sujaki",
//     brand1:"akhijsnd",
//     brand:"marutid sujaki",
//     brand1:"akhijsdnd",

// }
// console.log(car)

//////////////////////////////////////section 3 ////////////////////////////////////

// const student ={

// const student={
//     new_student:{
//         name:"akhilesh shaema ",
//         age:41,
//         star:"nakda"

//     }
// }
// console.log(new_student)

// const car={
//     brand:"rolls royal",
//     model:"rolls royal fantom",
//     carss:{
//         model:"maruti suzaki",
//         model:"ecco",
//     }
// }
// console.log(car)

// const employeeLiteral = {
//   id: 101,
//   name: "Priya Sharma",
//   role: "Software Engineer",
//   department: {
//     name: "Engineering",
//     floor: 3
//   },
//   getDetails() {
//     return `${this.name} (${this.role}) - ${this.department.name}`;
//   }
// };

// console.log(employeeLiteral.getDetails());
// // Output: Priya Sharma (Software Engineer) - Engineering


// const students = [
//   new Student("Aarav Patel", 101, "Computer Science"),
//   new Student("Diya Shah", 102, "Mechanical Engineering"),
//   new Student("Rohan Desai", 103, "Data Science")
// ];
////////////////////////////////SECTION 4//////////////////////////////

// const student={
//     name:"akhilesh sharma",
//     age:20,

// }
// console.log(student.name)
// console.log(student.age)

// const student={
//     name:"akhilesh sharma",
//     age:20,

// }
// console.log(student["name"])
// console.log(student["age"])


// const property={
//     name:"akilesh sharma",
//     age:5258,
//     studyAT:"Coding Gita"
// }
// console.log(property.name)
// console.log(property.age)
// console.log(property.studyAT)

// const property={
//     name:"akilesh sharma",
//     age:5258,
//     studyAT:"Coding Gita"
// }
// // console.log(property.name)
// // console.log(property.age)
// // console.log(property.studyAT)

// console.log(property["name"])
// console.log(property["age"])
// console.log(property["studyAT"])

// Create an object with five properties and print all values using both dot and bracket notation.

// const user = {
//   name: "Alex",
//   role: "Developer"
// };

// const keyToAccess = "role";

// // ❌ INCORRECT: Dot notation
// // JavaScript looks for a literal property named "keyToAccess" on the object.
// console.log(user.keyToAccess); 
// // Output: undefined

// // ✅ CORRECT: Bracket notation
// // JavaScript evaluates the variable first ("role") and then looks up user["role"].
// console.log(user[keyToAccess]); 
// Output: "Developer"

//////////////////////////////////////////////SECTION 5/////////////////////////////////

// 1. Create an object with two properties
// const car = {
//   make: "Toyota",
//   model: "Corolla"
// };

// // 2. Add a third property using dot notation
// car.year = 2024;

// // (Alternative: Add a property using bracket notation)
// // car["year"] = 2024;

// console.log(car);
// // Output: { make: "Toyota", model: "Corolla", year: 2024 }


// 2.Add a property whose key contains a space to an existing object.

// // 1. Existing object
// const book = {
//   title: "Dune",
//   author: "Frank Herbert"
// };

// // 2. Add a property with a space in the key using bracket notation
// book["publication year"] = 1965;

// console.log(book);
// // Output: { title: "Dune", author: "Frank Herbert", "publication year": 1965 }
// console.log(book["publication year"]); // Output: 1965
// // book.publication year; // ❌ SyntaxError

// 3.Start with an empty object and add four properties one by one.
// const profile={};
// profile.username="akhilesh shara";
// profile.level=12;
// profile.isActive=true;
// profile["favorite language"]="Javascript";
// console.log(profile)  

// // Start with an initial object
// const laptop = {
//   brand: "Dell"
// };

// // 1. Add standard properties using dot notation
// laptop.model = "XPS 15";
// laptop.ramGB = 16;

// // 2. Add a property with a space using bracket notation
// laptop["screen size"] = "15.6 inches";

// // 3. Add a property using a variable key with bracket notation
// const dynamicKey = "storageType";
// laptop[dynamicKey] = "NVMe SSD";

// console.log(laptop);


////////////////////////////////////SECTION 6////////////////////////

// const information={
//   age:50,
// }
// information.age=55,
// console.log(information.age)

const information={
  age:50,
}
information["age"]=55,
console.log(information.age)
console.log(information["age"])


// Create the object
const car = {
  brand: "Toyota",
  model: "Corolla",
  year: 2020,
  color: "Blue"
};

// Print initial object
console.log("Initial Object:", car);

// Update two properties
car.year = 2023;
car["color"] = "Midnight Black";

// Print again to show changes
console.log("Updated Object:", car);


const product = {
  name: "Wireless Mouse",
  price: 25 // Originally a number
};

console.log("Before:", product.price, "| Type:", typeof product.price);

// Change the number into a string
product.price = "$25.00";

console.log("After:", product.price, "| Type:", typeof product.price);

