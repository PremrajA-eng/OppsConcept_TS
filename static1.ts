class static1{
    company="xyz company";
    static empName="shami";

    //static method
    static add(){
        let a=4;
        let b=5;
        let c=a+b;
        console.log(c)

    }
}

let s1 = new static1();
console.log(s1.company);
console.log(static1.empName);   // static members we can access directly using class name .
static1.add();