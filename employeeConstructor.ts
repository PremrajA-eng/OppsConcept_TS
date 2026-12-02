class employeeConstructor{
name:string
role:string
age:number
constructor(a:string,b:string,c:number){
    this.name=a;
    this.role=b;
    this.age=c;
    console.log("Hello Constructor")
}

}

let emp=new employeeConstructor("prem","lead",33);
let emp2=new employeeConstructor("Raj","lead",23);
console.log(emp);
console.log(emp2);
