class Employee {

   name="prem";     //it is class properties
   role="Test Lead"; // class properties
  
   aMethod(){
    console.log(this.name) // this keyword is use to refer current object property.
    console.log(this.role)
    let city ="Pune";
    console.log(city)
   }

}
let emp=new Employee(); // object creation
emp.aMethod();
emp.name="raj";
emp.aMethod();
