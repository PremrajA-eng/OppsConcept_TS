let arr1=[10,30,40,80];
console.log(...arr1);

let arr2=[...arr1]
console.log(arr2);

let arr=[5,4,4,3,3]
let arr3=[...arr1,...arr]
console.log(arr3)

// add elements to an existing array

let student={
    name:"prem",
    rollNo:50,
    age:33
}
let std={...student}
console.log(std);