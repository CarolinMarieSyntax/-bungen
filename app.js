// Lieblingstiere
const favoriteAnimals = ["Panda", "Fuchs", "Krake", "Kolibri"];
const uppercaseAnimals = favoriteAnimals.map((animal) => animal.toUpperCase());

console.log("Lieblingstiere in Großbuchstaben:", uppercaseAnimals);

const animalsOutput = document.querySelector("#animals-output");
animalsOutput.textContent = uppercaseAnimals.join(", ");

// Preise
const prices = [12.4, 19.99, 3.5, 7];
const formattedPrices = prices
  .map((price) => Math.ceil(price))
  .map((roundedPrice) => `${roundedPrice} €`);

console.log("Gerundete Preise:", formattedPrices);

const pricesOutput = document.querySelector("#prices-output");
pricesOutput.textContent = formattedPrices.join(" | ");

