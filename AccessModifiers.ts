// public - Accessible throught the project
// , private - access in same class only
//  , prtectred  - accessible in class as well as package
// , default - same like public but if no keyword i s provided

class employee{
    name="prem"; // it is public by default
    public role="Automation Tester"; // public access modifier 
    private city ="pune";
    protected company ="google";
 
    aMethod(){
        console.log(this.name);
        console.log(this.role);
        console.log(this.city);
        console.log(this.company);
    }

    private bMethod(){
        console.log(this.name);
        console.log(this.role);
        console.log(this.city);
        console.log(this.company);
    }
}

let emp1=new employee()
emp1.aMethod();