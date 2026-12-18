// Home Work

// take 1 20 integers array & find the below things

// 1. count of odd numbers
// 2. count of even numbers
// 3. count of emrip numbers  not resolved
// 4. count of positive numbers
// 5. count of negative numbers
// 6.print the sum of entire array
// 7.print the multiplication of array only if 0 is not present 

// 1. count of odd numbers

// let arr = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10,
//            11, 12, 13, 14, 15, 16, 17, 18, 19, 20];

// let count = 0;

// for (let i = 0; i < arr.length; i++) {
//     if (arr[i] % 2 !== 0) {
//         count++;
//     }
// }

// console.log("Count of odd numbers:", count);



// 2. count of even numbers

// let arr = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10,
//            11, 12, 13, 14, 15, 16, 17, 18, 19, 20];

//            let count = 0;

//            for (let i =0; i < arr.length; i++) {
//             if (arr[i] % 2 === 0) {
//                 count++;
//             }
//            }
// console.log("Count of even numbers:", count);



// 3. count of positive numbers

// let arr = [-2, 5, -8, 10, 0, 15, -3, 20];

// let count = 0;

// for (let i = 0; i < arr.length; i++) {
//     if (arr[i] > 0) {
//         count++;
//     }
// }

// console.log("Positive numbers count:", count);



// 4. count of negative numbers

// let arr = [-2, 5, -8, 10, 0, 15, -3, 20];

// let count =0;

// for (let i = 0; i < arr.length; i++) {
//     if (arr[i] < 0) {
//         count++;
//     }
// }

// console.log("Negative numbers count:", count);



// 5. print the sum of entire array

// let arr = [1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20];

// let sum = 0;

// for (let i = 0; i < arr.length; i++) {
//     sum += arr[i];
// }
// console.log("Sum of entire array:", sum);


// 6. print the multiplication of array only if 0 is not present


let arr = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10,
           11, 12, 13, 14, 15, 16, 17, 18, 19, 20];

           let multiplication = 1;

for (let i = 0; i < arr.length; i++) {
    if (arr[i] === 0) {
        multiplication = 0;
        break;
    }
    else{
        multiplication *= arr[i];
    }

    
}
console.log("Multiplication of array:", multiplication);