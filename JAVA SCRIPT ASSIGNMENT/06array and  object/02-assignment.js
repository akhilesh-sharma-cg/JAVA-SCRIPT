// // Q1
// // let arr=[1,2,3];
// // arr.push(4,5)
// // console.log(arr)

// // 2
// // let arr=[];
// // arr.push(5,10,15)
// // console.log(arr)

// 3.
// // let arr = ["Pen", "Book"];

// // arr.push("Eraser", "Scale");

// // console.log(arr);
// // Q4
// // //push() adds new elements at the end (last position) of an array.

// // Q5

// // let arr = ["Pen", "Book"];
// // arr.push("Eraser");
// // console.log(arr);


// //////////////////////////////////////////////////////pop//////////////////////////////////////////////////////////

// // let arr = [10, 20, 30, 40, 50];

// // let removed1 = arr.pop();
// // let removed2 = arr.pop();

// // console.log("Modified Array:", arr);
// // console.log("First Removed Value:", removed1);
// // console.log("Second Removed Value:", removed2);



// // let colors = ["Red", "Blue", "Green"];

// // let removed = colors.pop();

// // console.log(colors);
// // console.log(removed);
// // Q3
// // let arr = [100, 200, 300, 400];

// // let result = arr.pop();

// // console.log(result);
// // console.log(arr);
// // Q4
// // let arr = [10, 20, 30];

// // let x = arr.pop();

// // console.log(x);
// // Q5
// // // let arr = [];

// // // let x = arr.pop();

// // // console.log(x);
// // // console.log(arr);

// ////////////////////////////////////////////////////////////UNSHIFT///////////////////////////////////////////////////////////
// // 1. Add "HTML" at the beginning
// let arr1 = ["CSS", "JavaScript"];

// arr1.unshift("HTML");

// console.log(arr1);
// // Output: ["HTML", "CSS", "JavaScript"]


// // 2. Add 5 and 10 at the beginning
// let arr2 = [20, 30];

// arr2.unshift(5, 10);

// console.log(arr2);
// // Output: [5, 10, 20, 30]


// // 3. Create an empty array and add three cities
// let cities = [];

// cities.unshift("Ahmedabad");
// cities.unshift("Surat");
// cities.unshift("Rajkot");

// console.log(cities);
// // Output: ["Rajkot", "Surat", "Ahmedabad"]


// // 4. Where does unshift() add new elements?
// // unshift() adds new elements at the beginning (index 0) of an array.


// // 5. Can unshift() add more than one element at the same time?
// // Yes, unshift() can add multiple elements in a single call.

// let numbers = [30, 40];

// numbers.unshift(10, 20);

// console.log(numbers);
// // Output: [10, 20, 30, 40]


// // 1. Remove the first city using shift()
// let cities = ["Ahmedabad", "Surat", "Rajkot", "Vadodara"];

// let removedCity = cities.shift();

// console.log(cities);
// console.log(removedCity);

// // Output:
// // ["Surat", "Rajkot", "Vadodara"]
// // Ahmedabad


// // 2. Call shift() twice
// let arr = [10, 20, 30, 40];

// let a = arr.shift();
// let b = arr.shift();

// console.log(arr);
// console.log(a);
// console.log(b);

// // Output:
// // [30, 40]
// // 10
// // 20


// // 3. Store the removed element in a variable
// let fruits = ["Apple", "Banana", "Mango"];

// let removed = fruits.shift();

// console.log(removed);
// console.log(fruits);

// // Output:
// // Apple
// // ["Banana", "Mango"]


// // 4. Difference between shift() and pop()
// // shift() removes the first element of an array.
// // pop() removes the last element of an array.


// // 5. What does shift() return?
// // shift() returns the removed first element.
// // If the array is empty, it returns undefined.


// // 1. Create an array of 6 fruits and find existing and non-existing fruit indexes
// let fruits = ["Apple", "Banana", "Mango", "Orange", "Grapes", "Kiwi"];

// console.log(fruits.indexOf("Mango"));
// console.log(fruits.indexOf("Pineapple"));

// // Output:
// // 2
// // -1


// // 2. Find the index of "B"
// let arr = ["A", "B", "C", "B", "D"];

// console.log(arr.indexOf("B"));

// // Output:
// // 1


// // 3. Create an array of 4 student names and find a name's index
// let students = ["Akhilesh", "Aman", "Krishna", "Divyanshu"];

// console.log(students.indexOf("Akhilesh"));

// // Output:
// // 0


// // 4. What does indexOf() return if the element is not found?
// // It returns -1.


// // 5. What if the element appears more than once?
// // indexOf() returns the index of the first occurrence.


// // 1. Create an array where one element is repeated 3 times
// let fruits = ["Apple", "Banana", "Mango", "Banana", "Orange", "Banana"];

// console.log(fruits.lastIndexOf("Banana"));

// // Output: 5


// // 2. Find the last index of "Y" and "X"
// let arr = ["X", "Y", "Z", "Y", "X"];

// console.log(arr.lastIndexOf("Y"));
// console.log(arr.lastIndexOf("X"));

// // Output:
// // 3
// // 4


// // 3. Create an array of 5 numbers with one number repeated
// let numbers = [10, 20, 30, 20, 40];

// console.log(numbers.lastIndexOf(20));

// // Output: 3


// // 4. How is lastIndexOf() different from indexOf()?
// // indexOf() returns the index of the first occurrence.
// // lastIndexOf() returns the index of the last occurrence.


// // 5. When would you prefer lastIndexOf() over indexOf()?
// // When an element appears multiple times and we want to find
// // the position of its last occurrence, we use lastIndexOf().


// // 1. Create an array of friends' names and check if a name exists
// let friends = ["Aman", "Krishna", "Divyanshu", "Rahul"];

// if (friends.includes("Aman")) {
//     console.log("Name is present");
// } else {
//     console.log("Name is not present");
// }

// // Output: Name is present


// // 2. Check if 33 and 55 are present
// let numbers = [11, 22, 33, 44];

// console.log(numbers.includes(33));
// console.log(numbers.includes(55));

// // Output:
// // true
// // false


// // 3. Check whether subjects exist
// let subjects = ["Maths", "Science", "English", "Computer"];

// console.log(subjects.includes("Science"));
// console.log(subjects.includes("Hindi"));

// // Output:
// // true
// // false


// // 4. What does includes() return?
// // includes() returns true if the element is present.
// // It returns false if the element is not present.


// // 5. Does includes() work for both numbers and strings?
// // Yes, includes() works with both numbers and strings.
// // Example:
// // [10, 20, 30].includes(20) returns true.
// // ["Apple", "Mango"].includes("Apple") returns true.


// // 1. Create an array of 5 numbers and reverse it
// let numbers = [10, 20, 30, 40, 50];

// console.log("Before reversing:", numbers);

// numbers.reverse();

// console.log("After reversing:", numbers);

// // Output:
// // Before reversing: [10, 20, 30, 40, 50]
// // After reversing: [50, 40, 30, 20, 10]


// // 2. Reverse the array ["A", "B", "C", "D"]
// let arr = ["A", "B", "C", "D"];

// arr.reverse();

// console.log(arr);

// // Output: ["D", "C", "B", "A"]


// // 3. Create an array of 4 city names and reverse it
// let cities = ["Ahmedabad", "Surat", "Rajkot", "Vadodara"];

// cities.reverse();

// console.log(cities);

// // Output: ["Vadodara", "Rajkot", "Surat", "Ahmedabad"]


// // 4. Does reverse() create a new array or modify the original one?
// // reverse() modifies the original array. It does not create a new array.


// // 5. What does "in-place" mean?
// // In-place means modifying the original array directly
// // without creating a separate new array.

// // 1. Sort 5 student names alphabetically
// let students = ["Rahul", "Akhilesh", "Krishna", "Aman", "Divyanshu"];

// students.sort();

// console.log(students);

// // Output:
// // ["Akhilesh", "Aman", "Divyanshu", "Krishna", "Rahul"]


// // 2. Sort the given array
// let animals = ["Dog", "Cat", "Elephant", "Ant"];

// animals.sort();

// console.log(animals);

// // Output:
// // ["Ant", "Cat", "Dog", "Elephant"]


// // 3. Sort the numbers
// let numbers = [40, 100, 5, 25];

// numbers.sort((a, b) => a - b);

// console.log(numbers);

// // Output:
// // [5, 25, 40, 100]


// // 4. Why does sort() give an incorrect order for numbers?
// // By default, sort() converts elements into strings
// // and sorts them alphabetically (lexicographically).
// // Therefore, numbers may not appear in numerical order.
// // We use (a, b) => a - b for ascending numerical order.


// // 5. Does sort() change the original array?
// // Yes, sort() modifies the original array directly.