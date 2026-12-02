let arr: number[] = [10, 50, 20, 80, 30];

const first = arr[0];
if (first === undefined) {
    throw new Error("Cannot find the largest number in an empty array.");
}

let largest = first;

for (const current of arr.slice(1)) {
    if (current > largest) {
        largest = current;
    }
}

console.log("Largest number:", largest);

let arr1: number[] = [20, 30, 54, 66, 99];
const firstSmall = arr1[0];
if (firstSmall === undefined) {
    throw new Error("Cannot find the smallest number in an empty array.");
}

let small = firstSmall;

for (const current of arr1.slice(1)) {
    if (current < small) {
        small = current;
    }
}
console.log("smalest number", small)
