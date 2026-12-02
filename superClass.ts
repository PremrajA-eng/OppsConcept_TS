class superClass{
constructor(){
    console.log("super Constructor")
}
}

class super2 extends superClass{
    constructor(){
        super();           
        console.log("super constructor2")
    }
}

let super1=new super2();
let supercl=new superClass();

