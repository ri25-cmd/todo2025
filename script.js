const btn = document.querySelector("#btn");
const todoText = document.querySelector("#TodoText");
const body = document.querySelector("body");
const list = document.createElement("div");


body.append(list);
list.classList.add("list");


btn.addEventListener("click", ()=>{
    if(todoText.value === ""){
        return;
    }

    const taskContainer = document.createElement("div");
    taskContainer.classList.add("taskContainer");

    const listItem = document.createElement("div");
    listItem.textContent = todoText.value;
    listItem.classList.add("listItem");

    const newBtn = document.createElement("button");
    newBtn.textContent = "Delete";
    newBtn.classList.add("newBtn");

    const done = document.createElement("input");
    done.type = "checkbox"; 
    done.classList.add("done");

    listItem.appendChild(done);
    taskContainer.appendChild(listItem);
    taskContainer.appendChild(newBtn);
    list.appendChild(taskContainer);

    todoText.value = "";


    newBtn.addEventListener("click", () => {
    taskContainer.remove();
    });

    
})