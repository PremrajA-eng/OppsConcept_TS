class Readonly1{
    empName="prem";
    readonly company="xyz company"
}

let r1 =new Readonly1();
r1.empName = "Premraj"
console.log(r1.empName);
console.log(r1.company);
// r1.company="zcx company";  //cant assign the to company;