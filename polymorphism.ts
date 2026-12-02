class methodOverload1 {
    a():void;

    a(testdata:number):void;

    a(testdata?:number){
        console.log("a method")
    }
}
let obj=new methodOverload1()
obj.a();
obj.a(500);



class methodOverride1{

    open(){
        console.log("opeing browser")
    }
}

class Chrome extends methodOverride1{
     open(){
        console.log("opeing browser chrome")
    }
}
let abc=new Chrome()
abc.open()