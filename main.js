let paragraph = document.createElement("p");
paragraph.textContent = "Hello";
document.body.appendChild(paragraph);

paragraph.textContent = "Привет";
paragraph.style.color = "blue";
paragraph.style.fontSize = "20px";

let ul = document.createElement("ul");
document.body.appendChild(ul);

let li = document.createElement("li");
li.textContent = "Новый элемент";
ul.appendChild(li);