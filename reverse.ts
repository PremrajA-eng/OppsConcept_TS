let revString:string="premraj";
let reverse:string ="";
for(let i=revString.length-1;i>=0;i--){

    reverse = reverse + revString[i];
    console.log(reverse)
   // console.log(revString[i])
}
console.log(reverse)

// palindrome
let palindrome:string="madam";
let reverse_pal:string="";
for(let i= palindrome.length-1;i>=0;i--)
{
   reverse_pal = reverse_pal + palindrome[i]
}
console.log(reverse_pal)
if(reverse_pal===palindrome)
{
    console.log("its a palindrome")
}
else
{
    console.log("not a palindrome")
}