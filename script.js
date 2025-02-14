const $ = document;
let btnOpenModal = $.getElementById("btnOpenModal");
let modalElem = $.getElementById("modalElem");
let btnAddNewTodo = $.getElementById("btnAddNewTodo");
let inputNewTodo = $.getElementById("inputNewTodo");
let btncloseModal = $.querySelector(".closeModal");
let btnRemove = $.querySelector(".remove");
let items = $.querySelector(".column");
// console.log(item);

let itemId = 0;

// ******************** دو تا باگ داره
// ** یکی روی همدیگه هم درگ میشن
// ** تسک های جدید حذف نمیشن

// todo
function createNewElement() {
  itemId++;
  let newTodo = $.createElement("div");
  newTodo.setAttribute("id", `item${itemId}`);
  newTodo.setAttribute("class", "item");
  newTodo.setAttribute("draggable", "true");
  newTodo.setAttribute("ondragstart", "dragStartHandler(event)");

  let newTodoSpan = $.createElement("span");
  newTodoSpan.innerHTML = inputNewTodo.value;
  newTodo.appendChild(newTodoSpan);

  let iElem = $.createElement("i");
  iElem.classList.add("remove");
  iElem.innerHTML = "❌";

  iElem.addEventListener("click", removeHandler);

  newTodo.appendChild(iElem);

  items.appendChild(newTodo);
  inputNewTodo.value = "";
}
function addNewTodo() {
  if (inputNewTodo.value !== "") {
    createNewElement();
    closeModalHandler();
  }
}
function removeHandler(e) {
  // console.log(e.target.parentElement.id);
  let getParentID = e.target.parentElement.id;
  $.getElementById(getParentID).remove();
}

// modal
function modalHandler() {
  modalElem.style.opacity = 1;
  modalElem.style.zIndex = 5;
  modalElem.style.transform = "translate(50%, -5%)";
}
function closeModalHandler() {
  modalElem.style.opacity = 0;
  modalElem.style.zIndex = -1;
  modalElem.style.transform = "translate(50%, -100%)";
}

// dragging
function dragStartHandler(e) {
  e.dataTransfer.setData("itemElem", e.target.id);
  console.log(e.target.id);
}

// dropping
function dropHandler(e) {
  let targetID = e.dataTransfer.getData("itemElem");
  let getElement = $.getElementById(targetID);

  // bug
  // e.target.append(getElement);

  // اضافه کردن بررسی برای مشخص کردن مکان قرارگیری
  let targetColumn = e.target;

  // قرار دادن به عنوان فرزند آخر
  if (targetColumn.classList.contains("column")) {
    // اگر روی یک کانتینر که کلاس "column" دارد دراپ شود
    targetColumn.appendChild(getElement);
  } else {
    // اگر روی آیتم موجود در حال دراپ باشد
    targetColumn = targetColumn.closest(".column");
    if (targetColumn) {
      targetColumn.appendChild(getElement);
    }
  }
}
function dragEnterHandler(e) {}
function dragLeaveHandler(e) {}
function dragOverHandler(e) {
  e.preventDefault();
}

btnOpenModal.addEventListener("click", modalHandler);
btncloseModal.addEventListener("click", closeModalHandler);
btnAddNewTodo.addEventListener("click", addNewTodo);
