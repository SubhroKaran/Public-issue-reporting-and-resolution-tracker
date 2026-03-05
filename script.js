function register(){

let name=document.getElementById("name").value;
let email=document.getElementById("email").value;
let pass=document.getElementById("password").value;

if(name=="" || email=="" || pass==""){
document.getElementById("msg").innerText="Fill all fields";
return;
}

localStorage.setItem("user",email);
localStorage.setItem("name",name);
localStorage.setItem("pass",pass);

document.getElementById("msg").innerText="Registered! Now Login.";

}

function login(){

let email=document.getElementById("email").value;
let pass=document.getElementById("password").value;

let savedEmail=localStorage.getItem("user");
let savedPass=localStorage.getItem("pass");

if(email==savedEmail && pass==savedPass){

window.location.href="dashboard.html";

}
else{
document.getElementById("msg").innerText="Invalid login";
}

}