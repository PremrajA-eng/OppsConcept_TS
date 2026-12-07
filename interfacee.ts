 interface browser{
    open():void;

}
class chrome implements browser{
  open():void {
    console.log("opening chrome Browser")
  }
}
let browser1=new chrome()
browser1.open();
