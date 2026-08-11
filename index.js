// let todo = [
//   {
//     item: "",
//     dueDate: "",
//   },
// ];

// function addTodo() {
//   let inputElement = document.querySelector("#input-text");
//   let dateElement = document.querySelector("#todo-item");
//   let todoItem = inputElement.value;
//   let todoDate = dateElement.value;
//   todo.push({ item: todoItem, dueDate: todoDate });
//   inputElement.value = "";
//   dateElement.value = "";
//   displayItems();
// }

// function displayItems() {
//   let containerElement = document.querySelector("#Todo-container");
//   let newHtml = "";
//   for (let i = 0; i < todo.length; i++) {
//     let { item, dueDate } = todo[i];
//     newHtml += `
//      <div>
//      <span>${item}</span>
//      <span>${dueDate}</span>
//      <button class="btn-delete" onclick="todo.splice(${i},1) ;
//       displayItems()">Delete</button>
//      </div>
//      `;
//   }
//   containerElement.innerHTML = newHtml;
// }

let todoList = [];

displayItems();

function addTodo() {
  let inputElement = document.querySelector("#todo-input");
  let dateElement = document.querySelector("#todo-date");
  let todoItem = inputElement.value;
  let todoDate = dateElement.value;
  todoList.push({ item: todoItem, dueDate: todoDate });
  inputElement.value = "";
  dateElement.value = "";
  displayItems();
}

function displayItems() {
  let containerElement = document.querySelector(".todo-container");
  let newHtml = "";
  for (let i = 0; i < todoList.length; i++) {
    let { item, dueDate } = todoList[i];
    newHtml += `
      <span>${item}</span>
      <span>${dueDate}</span>
      <button class='btn-delete' onclick="todoList.splice(${i}, 1);
      displayItems();">Delete</button>
    `;
  }
  containerElement.innerHTML = newHtml;
}
