import { Super1 } from "./InheritanceConcept";
class super2 extends Super1{

b(){
    console.log("hello b method")
}
}
let s2=new super2()
s2.a(); // inherited from super 1
s2.b(); // belong to super2

