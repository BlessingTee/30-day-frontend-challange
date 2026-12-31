const heading = document.querySelector("h1");

const list = document.querySelector("ul")

heading.textContent = "Hello from JavaSvript";

heading.classList.add("highlight");

const item = document.createElement("li");

item.textContent = "A new list item";

list.append(item);

heading.classList.toggle("highlight");

heading.classList.remove("highlight");

const image = document.querySelector("img");

image.setAttribute("alt", "My picture");

heading.style.color = "teal";

image.src = "images/IMG_5469.JPG";

heading.textContent = "Today is a happy day!";

document.body.style.backgroundColor = "lightblue";

