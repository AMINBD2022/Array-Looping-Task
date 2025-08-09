
// Task 6
// Given an array of student objects, print each student’s name and marks.

// [
//   { name: "John", marks: 85 },
//   { name: "Alice", marks: 90 }
// ]
// Expected ooutput:
// John scored 85
// Alice scored 90


let student = [
  { name: "John", marks: 85 },
  { name: "Alice", marks: 90 }
]

for (let st = 0 ; st < student.length; st++){
    console.log(student[st].name , "scored" , student[st].marks);
}
