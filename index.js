let input = document.querySelector("#num");
let button = document.querySelector("#btn");
let generatePassword =  function () {

  let chars =
    "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*";

  let length = document.getElementById("num").value;

  for (let i = 0; i < 4; i++){
    let password = "";

    for (let j = 0; j < length; j++) {

    let randomIndex = Math.floor(Math.random() * chars.length);

    password += chars[randomIndex];
    }
 
    document.querySelector(`.box${i + 1}`).textContent = password;
  }
}
button.addEventListener("click", function(){
  console.log("click");
  generatePassword();
  input.value = "";
});