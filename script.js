const input = document.getElementById("eventName");
const addBtn = document.getElementById("addBtn");
const container = document.getElementById("container");

addBtn.addEventListener("click", function () {

    let eventText = input.value;

    if (eventText === "") {
        alert("please enter event");
        return;
    }
    let card = document.createElement("div");
    card.classList.add("card");

    let title = document.createElement("p");
    title.textContent = eventText;


    let delBtn = document.createElement("button");
    delBtn.textContent = "Delete";

    let editBtn = document.createElement("button");
    editBtn.textContent = "Edit";


    card.appendChild(title);
    card.appendChild(editBtn);
    card.appendChild(delBtn);

    container.appendChild(card);


    input.value = "";
});



container.addEventListener("click", function (e) {

    
    if (e.target.textContent === "Delete") {
        let card = e.target.parentElement;   
        card.remove();
    }

    if (e.target.textContent === "Edit") {
        let card = e.target.parentElement;
        let text = card.querySelector("p");  

        let newText = prompt("edit event", text.textContent);

        if (newText !== null && newText !== "") {
            text.textContent = newText;   
        }
    }

    
    if (e.target.tagName === "P") {
        e.target.parentElement.classList.toggle("completed");  
    }
});

console.log(container.children);