console.log("Javascript is connected")
// Complete variable definitions and random functions

const customName = document.getElementById("custom-name");
const generateBtn = document.querySelector(".generate");
const story = document.querySelector(".story");

function randomValueFromArray(array) {
  const random = Math.floor(Math.random() * array.length);
  return array[random];
}

// Raw text strings

// Willy the Goblin
// Big Daddy
// Father Christmas
const characters = ["Willy the Goblin", "Big Daddy", "Father Christmas"]

// the soup kitchen
// Disneyland
// the White House
const places = ["the soup kitchen", "Disneyland", "The White house"]
// spontaneously combusted
// melted into a puddle on the sidewalk
// turned into a slug and slithered away
const actions = ["spontaneously combusted", "melted into a puddle on the sidewalk", "turned into a slug and slithered away"]
// Partial return random string function

function returnRandomStoryString() {
  // It was 94 Fahrenheit outside, so :insertx: went for a walk. When they got to :inserty:, they stared in horror for a few moments, then :insertz:. Bob saw the whole thing, but was not surprised — :insertx: weighs 300 pounds, and it was a hot day.
  const randCharacter = randomValueFromArray(characters);
  const randPlaces = randomValueFromArray(places);
  const randActions=randomValueFromArray(actions);

  let storyText = "It was 94 Fahrenheit outside, so " + randCharacter + " went for a walk. When they got to "+ randPlaces + ", they stared in horror for a few moments, then " + randActions + ". Bob saw the whole thing, but was not surprised — " + randCharacter +" weighs 300 pounds, and it was a hot day."
  return storyText
}


// Event listener and partial generate function definition

generateBtn.addEventListener("click", generateStory);

function generateStory() {
  let newStory = returnRandomStoryString();
  if (customName.value !== "") {
    const name = customName.value;
    newStory = newStory.replace("Bob", name);
  }

  if (document.getElementById("uk").checked) {
    const weight = Math.round(300/14) + "stone";
    const temperature = Math.round((94-32) * (5/9)) + "celsius";
    newStory = newStory.replace("300 pounds", weight);
    newStory = newStory.replace("94 Fahrenheit", temperature);
  }

  // TODO: replace "" with the correct expression
  story.textContent = newStory;
  story.style.visibility = "visible";
}