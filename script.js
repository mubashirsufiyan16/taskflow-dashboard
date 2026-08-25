const showForm=(e)=>{
    e.preventDefault()
    document.getElementById('formElement').style.display='block';
}
const formElement = document.getElementById("formElement");

const title = document.getElementById("title");
const description = document.getElementById("description");
const priority = document.getElementById("priority");
const dueDate = document.getElementById("dueDate");

const displayTask = document.getElementById("displayTask");

let tasks = [];

console.log(displayTask)

