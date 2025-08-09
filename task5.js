
// ask 5
// Copy the given array into another array so that changing the copy does not affect the original.Change the first element of the copied array to 99.

// Input: [1, 2, 3]

// Expected Output:

// Original: [1, 2, 3] Copy: [99, 2, 3]

let mainNumber = [1,2,3];
let copyNumber = [];



for ( let num of mainNumber){
    copyNumber.push(num)
}
copyNumber[0] = 99;

let newarr1 = Array.from(mainNumber)

let newarr2 = [...mainNumber];

newarr1 [1] = 23;

newarr2[2] = 94;


console.log(mainNumber);
console.log(copyNumber);
console.log(newarr1);
console.log(newarr2);