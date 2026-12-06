// var marks=[80,90,100];
// marks[1]=75;
// console.log(marks)

// //if i will excede the indexing it  will give undefine///

// var arr=[]
// console.log(arr.length)

// let colors = ["Red", "Blue", "Green"];
// for (const color of colors) {
//     console.log(Red, indexOf(Red))
// }

// 1.Create a 4×2 matrix and print all elements of the second column.
// let mat=[
//     [1,2,3],
//     [4,5,6],
//     [7,8,9]
// ]
// console.log(mat[1])

// //2.const marks =
// let arr= [
//     [85, 90, 78],
//     [70, 75, 80],
//     [88, 82, 95],
//     [60, 65, 70]
// ];
// arr[1][1]=0;
// console.log(arr)

// const arr = [10, 20, 30];
// console.log(arr[3]);

// const codingGitaStudents = [
//     ["Jenil", [85, 90, 92]],
//     ["Mahir", [78, 80, 75]],
//     ["Yashvi", [88, 92, 89]]
// ];

// for(let i=0; i<= codingGitaStudents.length-1; i++){
//     let studentName = codingGitaStudents[i][0];
//     let studentMarks = codingGitaStudents[i][1];
//     let total=0
//     for(let j=0; j<=studentMarks.length-1 ; j++){
//         // console.log(studentMarks[j])
//         total += studentMarks[j];
//     }
//     // console.log(studentName, total)
//     let avg = total/studentMarks.length;
//     console.log("Name:", studentName );
//     console.log("Marks: ", studentMarks[0], studentMarks[1], studentMarks[2]);
//     console.log("Total: ", total );
//     console.log("Avearge :", avg );
//     // console.log(studentName, studentMarks)
// }


// // Loop through each student
// // Calculate total and average
// // Print:
// //     Name: ______
// //     Marks: __ __ __
// //     Total: __
// //     Average: __



// const attendance = [
//     ["Jenil", ["P", "P", "A", "P", "P"]],
//     ["Mahir", ["P", "A", "P", "P", "A"]],
//     ["Yashvi", ["P", "P", "P", "P", "P"]],
//     ["Arjun", ["A", "A", "P", "P", "A"]]
// ];
// let highestAttendence = 0;
// let topAttendence = ""
// for(let i=0; i<=attendance.length-1; i++){
//     let stName = attendance[i][0];
//     let stAttendence = attendance[i][1];
//     let c1=0
//     let c2=0;
//     for(let j=0; j<=stAttendence.length-1; j++){
//         stAttendence[j]=="P" ? c1++ : c2++;
//     }
//     let attPercentage = (c1/(c1+c2)) * 100;
//     if(attPercentage>highestAttendence){
//         highestAttendence = attPercentage
//         topAttendence = stName;
//     }
//     let status = attPercentage>=75 ? "Good" : "Low attendence";
//     console.log("Name", stName);
//     console.log("Present", c1);
//     console.log("Absent", c2);
//     console.log("Attendance", attPercentage);
//     console.log("Status", status);
//     console.log("----------------")
// }

// console.log("Highest Attendence =>", topAttendence)
// // Tasks:

// Loop through each student.
// Count total Presents and Absents.
// Calculate attendance percentage.



// Print in this format:
// Name: Jenil
// Present: 4
// Absent: 1
// Attendance: 80%
// Status: Good
// Status rule:
// ≥ 75% → Good
// < 75% → Low Attendance
// Bonus: Print the name of the student with highest attendance.


//Q14

// const numbers = [12, 7, 18, 25, 4, 9, 30];
// // for(let i=0;i<=numbers.length-1;i+=1){
// //     console.log(numbers[i])
// //     i++
// }

// // Given the array:
// const cities = ["Ahmedabad", "Surat", "Rajkot", "Vadodara", "Bhavnagar"];
// // Print all city names in reverse order (last to first) using a loop.
// for (i=cities.length-1;i>=0;i--){
//     console.log(cities[i])
// }

//Given the array:
// const scores = [12, 45, 7, 89, 23];
// let largest=0;
// let secLargest=0;
// for(i=0;i<scores.length;i++){
//     if(largest<scores[i]){
//         secLargest=largest
//         largest=scores[i]
//     }
// }
// console.log(largest,secLargest)

// const colors = ["Red", "Blue", "Green", "Yellow"];
// colors.push("purple")
// colors.unshift("black")
// console.log(colors)



// let sum=0;
// const matrix = [
//     [10, 20, 30],
//     [40, 50, 60]
// ];
// for(i=0;i<matrix.length;i++){
//     for(j=0;j<matrix[0].length;j++){
//         sum+=matrix[i][j]
        

//     }
// }
// console.log(sum)

// const marks = [45, 67, 89, 32, 76, 91, 54];
// // Count how many numbers are greater than 50 and print the count.
// let count=0;
// for(i=0;i<marks.length;i++){
//     if (marks[i]>50){
//         count+=1
//     }
//     else{
//         count+=0
//     }
// }
// console.log(count)

// const arr = [5, 10, 15, 20];
// console.log(arr[arr.length - 1]);
//answer=>20;

// const arr = [10, 20, 30];
// arr.unshift(5)
// console.log(arr)

// const fruits = ["Apple", "Banana", "Mango"];
// console.log(fruits.indexOf("Orange"));

// let nums = [1, 2, 3];
// nums.pop();
// nums.push(4);
// console.log(nums);

// const matrix = [
//     [10, 20],
//     [30, 40],
//     [50, 60]
// ];

// const data = [10, "Hello", false];
// console.log(typeof data[1]);

// const temperatures = [
//     ["Monday", 32],
//     ["Tuesday", 35],
//     ["Wednesday", 30],
//     ["Thursday", 28],
//     ["Friday", 33],
//     ["Saturday", 36],
//     ["Sunday", 31]
// ];
// highest=0;
// sum=0;
// for(i=0;i<temperatures.length;i++){
//     console.log(temperatures[i][1])
//     sum+=temperatures[i][1]
//     if(temperatures[i][1]>highest){
//         highest=temperatures[i][1]
//         day=temperatures[i][0]
//     }
//     if(temperatures[i][1]<temperatures[i+1]){
//         lowest=temperatures
//     }
// ////////////////////////////////////LEFT LOWEST TEMPERATURE/////////////////////////


// }
// console.log("highest Temperation =>" ,highest,day)
// console.log(sum/7)



// var matrix = [
//     [10, 20, 30, 40],
//     [50, 60, 70, 80],
//     [90, 11, 22, 33]
// ];

// for (let i = 0; i < matrix[0].length; i++) {
//     console.log(matrix[0][i]);
// }

// var matrix = [
//     [10, 20, 30],
//     [40, 50, 60],
//     [70, 80, 90],
//     [11, 22, 33]
// ];

// var result = [];

// for (let i = 0; i < matrix.length; i++) {
//     result.push(matrix[i][1]);
// }

// console.log(result.join(" "));



// let matrix = [
//     [10, 20, 30, 40],
//     [50, 60, 70, 80],
//     [90, 11, 22, 33],
//     [44, 55, 66, 77]
// ];
// for(i=0;i<matrix.length;i++){
//     for(j=0;j<matrix[0].length;j++){
//         if(i==j){
//             console.log(matrix[i][j])
//         }
//     }
// }

// var matrix = [
//     [10, 20, 30, 40],
//     [50, 60, 70, 80],
//     [90, 11, 22, 33],
//     [44, 55, 66, 77]
// ];

// var result = [];

// for (let i = 0; i < matrix.length; i++) {
//     result.push(matrix[i][3 - i]);
// }

// console.log(result.join(" "));

// var matrix = [
//     [10, 20, 30, 40],
//     [50, 60, 70, 80],
//     [90, 11, 22, 33]
// ];

// console.log(matrix[matrix.length - 1].join(" "));


// var matrix = [
//     [10, 20, 30],
//     [40, 50, 60],
//     [70, 80, 90],
//     [11, 22, 33]
// ];

// var result = [];

// for (let i = 0; i < matrix.length; i++) {
//     result.push(matrix[i][0]);
// }

// console.log(result.join(" "));

// var matrix = [
//     [10, 20, 30],
//     [40, 50, 60],
//     [70, 80, 90]
// ];

// for (let i = 0; i < matrix.length; i++) {
//     for (let j = matrix[i].length - 1; j >= 0; j--) {
//         console.log(matrix[i][j]);
//     }
// }

// var matrix = [
//     [10, 20, 30],
//     [40, 50, 60],
//     [70, 80, 90]
// ];

// var result = [];

// for (let j = 0; j < matrix[0].length; j++) {
//     for (let i = 0; i < matrix.length; i++) {
//         result.push(matrix[i][j]);
//     }
// }

// console.log(result.join(" "));

// var matrix = [
//     [10, 20, 30],
//     [40, 50, 60],
//     [70, 80, 90]
// ];

// var result = [];

// var top = 0;
// var bottom = matrix.length - 1;
// var left = 0;
// var right = matrix[0].length - 1;

// while (top <= bottom && left <= right) {

// 
//     for (let j = left; j <= right; j++) {
//         result.push(matrix[top][j]);
//     }
//     top++;

// 
//     for (let i = top; i <= bottom; i++) {
//         result.push(matrix[i][right]);
//     }
//     right--;

// 
//     if (top <= bottom) {
//         for (let j = right; j >= left; j--) {
//             result.push(matrix[bottom][j]);
//         }
//         bottom--;
//     }

//
//     if (left <= right) {
//         for (let i = bottom; i >= top; i--) {
//             result.push(matrix[i][left]);
//         }
//         left++;
//     }
// }

// console.log(result.join(" "));

var matrix = [
    [10, 20, 30],
    [40, 50, 60],
    [70, 80, 90]
];
for(i=0;i<matrix.length;i++){
    for(j=0;j,matrix[0].length;j++){
        if (i%2==0){
            console.log(matrix[0][j])
        }
    }
}