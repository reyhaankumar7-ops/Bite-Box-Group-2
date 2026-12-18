// Prime Number means this one value is only divisible by 1 and itself. For example 2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89, and so on.

function primeNumberfromarray(arr) {


    for (let i = 0; i < arr.length; i++) {
        let element = arr[i];
        let primevalue = 0;

        for (let j = 1; j <= element; j++) {
            if (element % j === 0) {
                primevalue++;
            }
        }
        if (primevalue === 2) {
            console.log(element + " is a prime number");
        }

    }

}

let array = [12, 13, 14, 15, 16, 17, 18, 19, 20];
primeNumberfromarray(array);


