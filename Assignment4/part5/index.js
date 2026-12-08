/*
Name: Isaiah M.
File: index.js(Assingment4-PArt5)
Date: December 7, 2026
Description: Prevents default page reload on form submission
*/

document.querySelectorAll("form").forEach((form) => {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
  });
});