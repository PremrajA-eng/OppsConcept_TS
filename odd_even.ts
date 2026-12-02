let arr:number[]=[12,123,354,545]

for(let i=0;i<arr.length;i++){

    const value = arr[i]!;
    if(value%2===0){
        console.log(value + " is even" )
    }
    else{
        console.log(value +" is odd")
    }

}

// Sum of array elements
let aarr2:number[]=[12,34,54,23,12]
let sum:number=0
for(let i=0;i<aarr2.length;i++){
    sum = sum + aarr2[i]!
}
console.log(sum)
