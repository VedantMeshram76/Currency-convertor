const BASE_URL = "https://open.er-api.com/v6/latest";

let country_dropdown = document.querySelectorAll(".cnty_list");
let button = document.querySelector("#btn");
let inputBox = document.querySelector("#num");
const fromCurr = document.querySelector(".from select");
const toCurr = document.querySelector(".to select");
const message = document.querySelector("#Message p");



// fill the dropdown
for (let select of country_dropdown) {
  for (let currencyCode in countryList) {
    let newOption = document.createElement("option");
    newOption.innerText = currencyCode;
    newOption.value = currencyCode;
    select.appendChild(newOption);
  }
}

// uppdate flag name

const updateflag = (element) => {
  currencyCode = element.value;
  countrycode = countryList[currencyCode]

  let img = element.parentElement.querySelector("img");
  img.src = `https://flagsapi.com/${countrycode}/shiny/64.png`;
}

country_dropdown.forEach((select) => {
  select.addEventListener("change", (e) => {
    updateflag(e.target);
  });
});

// input message

inputBox.addEventListener("input", function getrate(e) {
  let value = e.target.value;
  console.log(value);
  return value;
});



button.addEventListener("click", async (e) => {
  e.preventDefault();

  let response = await fetch(`${BASE_URL}/${fromCurr.value}`);
  let data = await response.json();
  let rate = data.rates[toCurr.value];
  let amount = Number(inputBox.value);

  //invalid entry
 if (amount <= 0 || isNaN(amount))
 {
    message.innerText = "Invalid Amount";
message.style.color = "red";

    return;
  }
  else {
    let convertedAmount = amount * rate;
    console.log("Converted Amount:", convertedAmount);
    console.log("Exchange Rate:", rate);
    message.innerHTML = `Converted Amount: ${convertedAmount.toFixed(2)} ${toCurr.value}`;
    message.style.color = "black";
  }



});






