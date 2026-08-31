const showForm = (e) => {
  e.preventDefault();

  document.getElementById("formElement").style.display = "block";
};

const closeForm = () => {
  formElement.style.display = "none";
};


const decreament=()=>{
  pendingCount.textContent=Number(pendingCount.textContent) -1;

}
function increaseCount(){
  completedCount.textContent = Number(completedCount.textContent) + 1;
  decreament()
}

function decreaseCount(){
  if(Number(pendingCount.textContent)>0){
  }else{
    pendingCount.textContent=0
  }
}
let editRow = null;

const formElement = document.getElementById("formElement");

const form = document.querySelector("form");

const title = document.getElementById("title");

const description = document.getElementById("description");

const priority = document.getElementById("priority");

const dueDate = document.getElementById("dueDate");

const submitBtn = document.getElementById("submitBtn");

const taskList = document.getElementById("taskList");

const taskCount = document.getElementById("taskCount");

const completedCount = document.getElementById("completedCount");
const pendingCount=document.getElementById("pendingCount")

formElement.addEventListener("submit", function (event) {
  event.preventDefault();

  const userTitle = title.value;

  const userDescription = description.value;

  const userPriority = priority.value;

  const userDueDate = dueDate.value;
  closeForm();

  if (editRow) {
    editRow.children[0].textContent = userTitle;
    editRow.children[1].textContent = userDescription;
    editRow.children[2].textContent = userPriority;
    editRow.children[3].textContent = userDueDate;

    editRow = null;
    submitBtn.textContent = "Submit";
    formElement.reset();
    closeForm();
    return;
  }

  const tr = document.createElement("tr");

  const titleTd = document.createElement("td");

  titleTd.textContent = userTitle;

  const descriptionTd = document.createElement("td");

  descriptionTd.textContent = userDescription;

  const priorityTd = document.createElement("td");

  priorityTd.textContent = userPriority;

  const dueDateTd = document.createElement("td");

  dueDateTd.textContent = userDueDate;

  const statusTd = document.createElement("td");

  const completeBtn = document.createElement("button");

  completeBtn.textContent = "Complete";

  completeBtn.classList.add("Button");

  const editBtn = document.createElement("button");

  editBtn.textContent = "Edit";

  editBtn.classList.add("Button");

  const deleteBtn = document.createElement("button");

  deleteBtn.textContent = "Delete";

  deleteBtn.classList.add("Button");

  statusTd.append(completeBtn, editBtn, deleteBtn);

  tr.append(titleTd, descriptionTd, priorityTd, dueDateTd, statusTd);
  pendingCount.textContent=Number(pendingCount.textContent)+1

  taskList.append(tr);
  taskCount.textContent = taskList.children.length;
  tr.style.borderBottom = "1px solid black";

  formElement.reset();

  // completed funtional
  completeBtn.addEventListener("click", function () {
    tr.classList.add("completed");
    completeBtn.textContent = "Completed";
    completeBtn.style.backgroundColor = "green";
    completeBtn.style.color = "white";

    editBtn.remove();
    deleteBtn.style.backgroundColor = "red";
    deleteBtn.style.color = "white";
    
    increaseCount()

    
    completeBtn.disabled=true
    if (completeBtn.textContent === true) {
    return;
}
  });
  // dlt functional
  deleteBtn.addEventListener("click", function () {
    tr.remove();
    decreaseCount()
  });

  // edit functional
  editBtn.addEventListener("click", function () {
    editRow = tr;

    title.value = tr.children[0].textContent;
    description.value = tr.children[1].textContent;
    priority.value = tr.children[2].textContent;
    dueDate.value = tr.children[3].textContent;

    formElement.style.display = "block";
    submitBtn.textContent = "Update";
  });
});
