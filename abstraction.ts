class loginpage{
    private enterusername(){
        console.log("username enterd");

    }
    private enterpass(){
        console.log("login password enterd")
    }
    private clickloginButton(){
        console.log("login clicked")
    }
    login(){
        this.enterusername()
        this.enterpass();
        this.clickloginButton()
    }
}
let loginPage=new loginpage();
loginPage.login();