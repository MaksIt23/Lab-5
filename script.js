//    ЗАДАНИЕ 1: Счетчик кликов

const counterBtn = document.querySelector("#counter-btn");
const counterValue = document.querySelector("#counter-value");

let count = 0;

counterBtn.addEventListener("click", () => {
  count++;
  counterValue.textContent = count;
});

//    ЗАДАНИЕ 2: Фильтрация списка фруктов

const filterInput = document.querySelector("#filter");
const fruitList = document.querySelector("#fruit-list");
const fruitItems = fruitList.querySelectorAll("li");

filterInput.addEventListener("input", (event) => {
  const searchText = event.target.value.toLowerCase().trim();

  fruitItems.forEach((item) => {
    const fruitName = item.textContent.toLowerCase();

    if (fruitName.includes(searchText)) {
      item.classList.remove("hidden");
    } else {
      item.classList.add("hidden");
    }
  });
});

//    ЗАДАНИЕ 3: Динамическая карточка товара

const products = [
  {
    name: "Смартфон",
    price: 49990,
    imageUrl: "https://picsum.photos/seed/phone/300/300",
  },
  {
    name: "Ноутбук",
    price: 89990,
    imageUrl: "https://picsum.photos/seed/laptop/300/300",
  },
  {
    name: "Наушники",
    price: 12990,
    imageUrl: "https://picsum.photos/seed/headphones/300/300",
  },
];

let productIndex = 0;

function createProductCard(name, price, imageUrl) {
  const card = document.createElement("div");
  card.className = "product-card";

  card.innerHTML = `
    <img src="${imageUrl}" alt="${name}">
    <h3>${name}</h3>
    <p>${price.toLocaleString("ru-RU")} ₽</p>
    <button class="btn">Купить</button>
  `;

  return card;
}

const addProductBtn = document.querySelector("#add-product-btn");
const productsContainer = document.querySelector("#products");

addProductBtn.addEventListener("click", () => {
  if (productIndex < products.length) {
    const product = products[productIndex];
    const card = createProductCard(
      product.name,
      product.price,
      product.imageUrl,
    );
    productsContainer.appendChild(card);
    productIndex++;
  } else {
    alert("Все товары уже добавлены!");
  }
});

// ЗАДАНИЕ 4: Список задач (To-Do) с делегированием событий

const taskInput = document.querySelector("#task-input");
const addTaskBtn = document.querySelector("#add-task-btn");
const todoList = document.querySelector("#todo-list");

function addTask() {
  const text = taskInput.value.trim();

  if (text === "") {
    return; // Не добавляем пустые задачи
  }

  const li = document.createElement("li");
  li.innerHTML = `
    <span>${text}</span>
    <button class="btn btn--danger delete-btn">Удалить</button>
  `;

  todoList.appendChild(li);
  taskInput.value = ""; // Очищаем поле ввода
}

addTaskBtn.addEventListener("click", addTask);

taskInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    addTask();
  }
});

todoList.addEventListener("click", (event) => {
  const deleteBtn = event.target.closest(".delete-btn");

  if (deleteBtn) {
    const li = deleteBtn.closest("li");
    li.remove();
  }
});
