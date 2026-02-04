// function sayHi() {
//     alert("Hello");
// }
//
// window.sayHi();

// document.body.style.background = "red";
// setTimeout(() => document.body.style.background = "", 1000);

// alert(location.href);
// if (confirm("Go to Wikipedia?")) {
//     location.href = "https://wikipedia.org";
// }

// document.body.myData = {
//     name: 'Caesar',
//     title: 'Imperator'
// };
//
// alert(document.body.myData.title);

// document.body.sayTagName = function() {
//     alert(this.tagName);
// };
//
// document.body.sayTagName();

// Element.prototype.sayHi = function() {
//     alert(`Hello, I'm ${this.tagName}`);
// };
//
// document.documentElement.sayHi();
// document.body.sayHi();

// 2
// const parent = document.body.querySelector(".parent");
//
// const addChild = document.body.querySelector("#add-child");
// addChild.addEventListener("click", () => {
//     // Only add a child if we don't already have one
//     // in addition to the text node "parent"
//     if (parent.childNodes.length > 1) {
//         return;
//     }
//     const child = document.createElement("div");
//     child.classList.add("child");
//     child.textContent = "child";
//     parent.appendChild(child);
// });
//
// const removeChild = document.body.querySelector("#remove-child");
// removeChild.addEventListener("click", () => {
//     const child = document.body.querySelector(".child");
//     parent.removeChild(child);
// });


// // Challenge 1:
// const box = document.getElementById("colorBox");
//
// document.getElementById("redBtn").addEventListener("click", () => {
//     box.style.backgroundColor = "red";
// });
//
// document.getElementById("greenBtn").addEventListener("click", () => {
//     box.style.backgroundColor = "green";
// });
//
// document.getElementById("blueBtn").addEventListener("click", () => {
//     box.style.backgroundColor = "blue";
// });

// //Challenge 2:
// const ul = document.getElementById("itemList");
//
// for (let i = 1; i <= 5; i++) {
//     const li = document.createElement("li");
//     li.textContent = "Item " + i;
//     ul.appendChild(li);
// }

// დავალება 1:
// const btn = document.getElementById("toggleBtn");
//
// btn.addEventListener("click", () => {
//     document.body.classList.toggle("dark-mode");
// });

// // დავალება 2:
// let count = 0;
//
// const countDisplay = document.getElementById("count");
// const plusBtn = document.getElementById("plusBtn");
// const minusBtn = document.getElementById("minusBtn");
//
// plusBtn.addEventListener("click", () => {
//     count++;
//     countDisplay.textContent = count;
// });
//
// minusBtn.addEventListener("click", () => {
//     count--;
//     countDisplay.textContent = count;
// });

// // Dark Mode Toggle
// const btn = document.getElementById("themeBtn");
//
// btn.addEventListener("click", () => {
//     document.body.classList.toggle("dark-theme");
//     if (document.body.classList.contains("dark-theme")) {
//         btn.textContent = "Light Mode";
//     } else {
//         btn.textContent = "Dark Mode";
//     }
// });

// // Simple Counter
// let count = 0;
// const countDisplay = document.getElementById("count");
// const increaseBtn = document.getElementById("increaseBtn");
// const decreaseBtn = document.getElementById("decreaseBtn");
//
// function updateDisplay() {
//     countDisplay.textContent = count;
//
//     if (count > 0) {
//         countDisplay.style.color = "green";
//     } else if (count < 0) {
//         countDisplay.style.color = "red";
//     } else {
//         countDisplay.style.color = "black";
//     }
// }
// increaseBtn.addEventListener("click", () => {
//     count++;
//     updateDisplay();
// });
// decreaseBtn.addEventListener("click", () => {
//     count--;
//     updateDisplay();
// });

// // Input Mirro
// const input = document.getElementById("textInput");
// const button = document.getElementById("showBtn");
// const display = document.getElementById("displayText");
//
// button.addEventListener("click", () => {
//     const text = input.value.trim();
//
//     if (text === "") {
//         alert("enter the text here");
//     } else {
//         display.innerText = text;
//     }
// });

// // List Generator
// const button = document.getElementById("addBtn");
// const ul = document.getElementById("memberList");
// let memberCount = 0;
//
// button.addEventListener("click", () => {
//     memberCount++;
//     ul.innerHTML += `<li>წევრი ${memberCount}</li>`;
// });
