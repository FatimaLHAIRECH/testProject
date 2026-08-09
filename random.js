const btnE1= document.querySelector(".btn");
const inputE1= document.getElementById("input");
const copyIconE1= document.querySelector(".fa-copy");
btnE1.addEventListener("click", ()=>{
    createPassword();   
});

copyIconE1.addEventListener("click", ()=>{
    copyPassword();
});

function createPassword() {
    const chars = 
         "0123456789abcdefghijklmnopqrstuvwxyz!@#$%^&*()_+?:{}[]ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const passwordLength = 14;
    let password = "";
    for (let i=0; i<passwordLength; i++) {
        const randomNum = Math.floor(Math.random() * chars.length);
       password += chars.substring(randomNum, randomNum + 1);
       /* console.log(randomNum,password);*/   
    }
    inputE1.value = password;
    alertContainerE1.innerText= password + " copied!";
}
    function copyPassword() {
        inputE1.select();
        inputE1.setSelectionRange(0, 9999);
        navigator.clipboard.writeText(inputE1.value);
    }


    /*password += chars[randomNum];
     console.log(password);
      alert(password);

     const out = document.querySelector(".password");
     if (out) out.textContent = password;

     return password;*/
