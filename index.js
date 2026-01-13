let phoneNumber = document.querySelectorAll("#tel")
let dateOfBirth = document.querySelectorAll("date")
let password = document.querySelectorAll("#password")
let button = document.querySelectorAll("#btn")
let form =  document.querySelectorAll("form")
let phoneError = document.querySelectorAll(".phone-alert")
let dateError = document.querySelectorAll("#date-alert")
let passwordError = document.querySelectorAll("#password-alert")
let invalidPhoneNumber = false;
let invalidPassword = false;
let invalidAge = false;
// window.onload =function(){
//   phoneError[0].innerText="invalid phone number" 
// }
const validatePhoneNumber = (value) => {
 
  if(value.length != 11){
    invalidPhoneNumber = true;
phoneError[0].innerText="invalid phone number"
 
    
  }else {
    invalidPhoneNumber = false;
    phoneError[0].innerText=""
  }

  
}

const validatePassword = (value) => {

// conditions for password validations

let hasUpperCase = /[A-Z]/.test(value);
 let hasLowerCase = /[a-z]/.test(value);
  let hasSpecialChar = /[!@#$%^&*(),.?":{}|<>]/.test(value);
 let isLongEnough = value.length >= 6;

 if(!hasUpperCase || !hasLowerCase ||!hasSpecialChar || !isLongEnough) {
  invalidPassword = true;
  passwordError[0].innerText="Password must contain at least one capital letter, one small letter, one special character, and be at least 6 characters long."
 }else {
  invalidPassword = false;
  passwordError[0].innerText=""
 }

}




const validateDateOfBirth = (value) => {
let inputedDate = new Date(value)
let today = new Date();
let age = today.getFullYear() - inputedDate.getFullYear();
let monthDifference = today.getMonth() - inputedDate.getMonth();


if(monthDifference < 0 ||  ( monthDifference === 0 && today.getDate() < inputedDate.getDate())){
  age--
}



if(age < 18) {
  
  dateError[0].innerText="You must be at least 18 years-old"
  invalidAge = true;
}else {
  invalidAge = false;
  dateError[0].innerText=""
}
}




