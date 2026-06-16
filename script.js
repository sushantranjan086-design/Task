// Form Validation

const form = document.getElementById("contactForm");

form.addEventListener("submit", function(event){

    event.preventDefault();

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();

    let message = document.getElementById("message");

    if(name === "" || email === ""){

        message.style.color = "red";
        message.innerHTML = "All fields are required!";
        return;

    }

    let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if(!emailPattern.test(email)){

        message.style.color = "red";
        message.innerHTML = "Invalid Email Format!";
        return;

    }

    message.style.color = "green";
    message.innerHTML = "Form Submitted Successfully!";

});


// Dynamic To-Do List

function addTask(){

    let taskInput = document.getElementById("taskInput");

    let task = taskInput.value.trim();

    if(task === ""){

        alert("Please enter a task.");
        return;

    }

    let li = document.createElement("li");

    li.innerHTML =
    `
    ${task}
    <button class="delete-btn">Delete</button>
    `;

    li.querySelector(".delete-btn").addEventListener("click", function(){

        li.remove();

    });

    document.getElementById("taskList").appendChild(li);

    taskInput.value = "";

}