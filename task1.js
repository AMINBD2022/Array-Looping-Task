// Task 1
// Write a JavaScript code to reverse the array colors without using the reverse method.
// Input: const colors = ['red', 'blue', 'green', 'yellow', 'orange']
// Output:
// ['orange', 'yellow', 'green', 'blue', 'red']


const colors = ['red', 'blue', 'green', 'yellow', 'orange'];

let reverseColors = [];

let  color = 1;
while (color < colors.length){
    reverseColors.unshift(colors[color]);
    color++;
}console.log(reverseColors);
