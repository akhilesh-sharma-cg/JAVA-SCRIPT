// let num1 = 10;
// let num2 = num1;
// num2 = 20;
// console.log(num1); // 10
// console.log(num2); // 20

// let str1 = "Hello";
// let str2 = str1;

// str2 = "JavaScript";

// console.log(str1); // Hello
// console.log(str2); // JavaScript

// let isActive = true;
// let status = isActive;

// status = false;

// console.log(isActive); // true
// console.log(status);   // false

// let a = 100;
// let b = a;

// console.log("Before modification:");
// console.log("a =", a);
// console.log("b =", b);
// b = 500;
// console.log("After modification:");
// console.log("a =", a);
// console.log("b =", b);

// obj1={
//     name:"akhilesh sharma",
//     std:10

// }
// obj2=obj1;
// console.log(obj1)
// console.log(obj2)
// console.log(obj1==obj2)
// if we assign the object to variable than we store that object to variable than that both value are same.

// let student1 = {
//     name: "Akhilesh",
//     age: 20,
//     course: "JavaScript"
// };

// let student2 = student1;
// let student3 = student1;

// // Change a property using the third variable
// student3.age = 25;
// //object,array are mutable

// // Print using the first variable
// console.log(student1);

// obj={
//     name:"akhilesh",
//     std:"10",
//     age:18
// }
// a=obj;
// b=obj;
// c=obj;
// a.name="purva sharma"
// b.std=15;
// c.age=50;
// console.log(obj)

// let student1 = {
//     name: "Rahul",
//     marks: 85
// };

// let student2 = student1;

// // Change marks through the second variable
// student2.marks = 95;

// // Print both objects
// console.log("Student 1:", student1);
// console.log("Student 2:", student2);

// let person1 = {
//     name: "Akhilesh",
//     age: 20
// };

// // Simple assignment
// let person2 = person1;

// // Modify property through person2
// person2.age = 25;

// // Print both variables
// console.log(person1);
// console.log(person2);

// let person1 = {
//     name: "Rahul",
//     age: 20
// };

// // Both variables point to the same object
// let person2 = person1;

// // Assign a completely new object to person2
// person2 = {
//     name: "Amit",
//     age: 25
// };

// // Print both variables
// console.log("Person 1:", person1);
// console.log("Person 2:", person2);

// let obj1 = {
//     marks: 80
// };

// let obj2 = obj1;

// // Change obj2
// obj2.marks = 100;

// console.log(obj1); // { marks: 100 }
// console.log(obj2); // { marks: 100 }


// let student1 = {
//   name: "Rahul",
//   marks: 75,
// };

// let student2 = student1;

// // Change name through first reference
// student1.name = "Akhilesh";

// // Change marks through second reference
// student2.marks = 95;

// console.log("Question 1:");
// console.log(student1);



// var s1 = { name: "Arvind", marks: 78 };
// var s2 = s1;

// // Change name using s1
// s1.name = "Vikram";

// // Change marks using s2
// s2.marks = 90;

// console.log("Question 2:");
// console.log(s1);
// console.log(s2);


// let student3 = {
//   name: "Amit",
//   course: "HTML",
//   marks: 80,
// };

// let student4 = student3;
// let student5 = student3;

// // Update name using first variable
// student3.name = "Karan";

// // Update course using second variable
// student4.course = "JavaScript";

// // Update marks using third variable
// student5.marks = 98;

// console.log("Question 3:");
// console.log(student3);


// let person1 = {
//   name: "Rohit",
//   age: 21,
// };

// let person2 = person1;

// // Modify original object through person2
// person2.age = 25;

// // Reassign person2 to a brand new object
// person2 = {
//   name: "Akhilesh",
//   age: 20,
// };

// console.log("Question 4:");
// console.log("Person 1:", person1);
// console.log("Person 2:", person2);




// let studentProfile = {
//     name: "Akhilesh",
//     course: "JavaScript",
//     marks: 85
// };

// // Display variable holds the same reference
// let display = studentProfile;

// // Update marks through display
// display.marks = 95;

// console.log("Question 1:");
// console.log("Original Profile:", studentProfile);
// console.log("Display Profile:", display);

// let codingGitaStudent = {
//     name: "Rahul",
//     course: "HTML",
//     marks: 80
// };

// // Two places accessing the same student profile
// let courseSection = codingGitaStudent;
// let resultSection = codingGitaStudent;

// // Change course from one place
// courseSection.course = "Full Stack Development";

// // Change marks from another place
// resultSection.marks = 98;

// console.log("Question 2:");
// console.log("Final Profile:", codingGitaStudent);




// let profile = {
//     name: "Amit",
//     course: "Python",
//     marks: 75
// };

// // Create two additional references
// let reference1 = profile;
// let reference2 = profile;

// // Change name through first reference
// reference1.name = "Vikram";

// // Change marks through second reference
// reference2.marks = 92;

// console.log("Question 3:");
// console.log("Original Profile:", profile);



// let mainProfile = {
//     name: "Arvind",
//     course: "JavaScript",
//     marks: 70
// };

// // Result display holds the reference
// let resultDisplay = mainProfile;

// // Update marks from result display screen
// resultDisplay.marks = 99;

// console.log("Question 4:");
// console.log("Main Profile:", mainProfile);
// console.log("Result Display:", resultDisplay);

// // Explanation:
// // Both variables point to the same object in memory,
// // so updating marks through resultDisplay also updates mainProfile.



// let arr1 = [10, 20, 30];

// // Assign the same array to another variable
// let arr2 = arr1;

// // Add a new number using arr2
// arr2.push(40);

// console.log("Question 1:");
// console.log("Array 1:", arr1);
// console.log("Array 2:", arr2);

// // Explanation:
// // Both variables point to the same array, so changes
// // made through one variable are visible through the other.




// let numbers1 = [5, 10, 15];

// let numbers2 = numbers1;

// // Change index 0 through numbers2
// numbers2[0] = 100;

// console.log("Question 2:");
// console.log("Original Array:", numbers1);
// console.log("Second Reference:", numbers2);

// // Explanation:
// // The change appears in the original array because
// // both variables reference the same array in memory.




// let values1 = [1, 2, 3];

// let values2 = values1;

// // Add an element using values1
// values1.push(4);

// // Remove the last element using values2
// values2.pop();

// console.log("Question 3:");
// console.log("Array 1:", values1);
// console.log("Array 2:", values2);

// // Explanation:
// // Only ONE array exists in memory because both variables
// // point to the same array.


// let arr3 = [10, 20, 30];

// let arr4 = arr3;

// // Change index 1 using arr3
// arr3[1] = 200;

// // Add an element using arr4
// arr4.push(40);

// console.log("Question 4:");
// console.log("Final Array:", arr3);

// // Explanation:
// // Both changes are present because arr3 and arr4
// // point to the same array in memory.

