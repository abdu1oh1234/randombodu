let avatar = document.querySelector(".avatar");
let surname = document.querySelector(".surname");
let ish = document.querySelector(".ish");
let tel = document.querySelector(".tel");
let yosh = document.querySelector(".yosh");
let manzil = document.querySelector(".manzil");
let email = document.querySelector(".email");

let a = "hello";

function getRandomOdam() {
  fetch("https://randomuser.me/api/")
    .then((response) => response.json())
    .then((data) => {
      let malumot = data.results[0];
      console.log(malumot);
      avatar.src = malumot.picture.large;
      surname.innerHTML = `${malumot.name.first} ${malumot.name.last}`;
      tel.innerHTML = `<b>Phone number</b> ${malumot.phone}`;
      manzil.innerHTML = ` ${malumot.location.city}`;
      yosh.innerHTML = ` <b>Age</b>  ${malumot.dob.age}`;
      email.innerHTML = ` <b>Email</b>  ${malumot.email}`;

    })
    .catch((error) => console.log(error));
}
