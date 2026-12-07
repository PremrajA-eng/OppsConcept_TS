class BankAccount {
    private balance:number=50000;
    deposit(amount:number)
    {
        this.balance=this.balance+amount;  // 600000=50000+10000
    }
    getBalance(){
        return this.balance;
    }
}
let account = new BankAccount()
account.deposit(10000);
console.log(account.getBalance());
account.deposit(30000);
console.log(account.getBalance());