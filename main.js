let id = (id) => document.getElementById(id);
let classes = (classes) => document.getElementsByClassName(classes);


let userName = id("username"),
    email = id("email"),
    password = id("password"),
    form = id("form"),
    errorMSG = classes("error"),
    failureICON = classes("failure-icon"),
    successIcon = classes("success-icon");




form.addEventListener("submit",(e)=>{
  e.preventDefault();

  engine(userName,0,"User Name cannot be blank");
  engine(password,1,"Passowrd cannot be blank");
  engine(email,2,"Email cannot be blank");

});

let engine = (id,serial,message) => {
  if (id.value.trim() === ""){
    errorMSG[serial].innerHTML = message;
    id.style.border = "2px solid red"

    failureICON[serial].style.opacity = "1";
    successIcon[serial].style.opacity = "0";


  }else{
    errorMSG[serial].innerHTML = "";
    id.style.border = "2px solid green"

    failureICON[serial].style.opacity = "0";
    successIcon[serial].style.opacity = "1";
  }
};



