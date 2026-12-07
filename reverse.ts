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

let rstr:string="sudarshan";
for(let i=rstr.length-1;i>=0;i--)
{
    console.log(rstr[i]);
}

let rnum:number=1234;
let rev_num:number=0;

while(rnum>0){
          let digit = rnum % 10;                    // 1234%10 = 123.4
          rev_num=rev_num * 10 + digit;   // 0 * 10 + 123.4
          rnum=Math.floor(rnum/10);
}

console.log("revverse number",rev_num);
// factorial of number

let fnum:number=5;
let factorial=1;
for(let i=1; i<=fnum; i++)
{
     factorial=factorial*i;

}
console.log(factorial);

// check palindrome string  == MADAM

let pstr:string="madamn";
let revStr:string=""

for(let i=pstr.length-1;i>=0;i--){

   revStr=revStr + pstr[i];

}
if(revStr===pstr){
    console.log("its a palindrome")
}
else{
    console.log("not a palindrome")
}
