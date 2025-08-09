
// Use a for...of loop to concatenate all the elements of an array into a single string.
// Input: var numbers = ['Tom', 'Tim', 'Tin', 'Tik']
// Output:
// 'TomTimTinTik'

var numbersSrt  = ['Tom', 'Tim', 'Tin', 'Tik'];

let num ='';
// let num1;

for (name of numbersSrt){
    num = num + name;
} console.log(num); 