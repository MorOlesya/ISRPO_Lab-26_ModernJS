// console.log("\n=== Деструктуризация массивов ===");
// const colors = ["red", "green", "blue"];

// const color1 = colors[0];
// const color2 = colors[1];
// console.log(color1, color2);

// const [firstColor, secondColor, thirdColor] = colors;
// console.log(firstColor, secondColor, thirdColor);

// const [primary, , tertiary] = colors;
// console.log(primary, tertiary);

// const [c1, c2, c3, c4 = "yellow"] = colors;
// console.log(c4);


// console.log("Деструктуризация объектов");

// const user = {
//     name: "Alice",
//     age: 25,
//     city: "Moscow",
// };

// const userName = user.name;
// const userAge = user.age;
// console.log(userName, userAge);

// const {name, age, city} = user;
// console.log(name, age, city);

// const { name: fullname, age: years } = user;
// console.log(fullname, years);

// const { name: personName, country = "Russia" } = user;
// console.log(personName, country);

// console.log("Деструктуризация в параметрах");

// function printUserOld(user) {
//     console.log(`Имя: ${user.name}`);
//     console.log(`Возраст: ${user.age}`);
//     console.log(`Город: ${user.city}`);
// }

// function printUser({ name, age, city }) {
//     console.log(`Имя: ${name}`);
//     console.log(`Возраст: ${age}`);
//     console.log(`Город: ${city}`);
// }

// printUserOld(user);
// console.log();
// printUser(user);

// const product = {
//     name: "Milk",
//     price: 10,
//     category: "A",
//     inStock: 100,
// };

// const { name, price, category, inStock } = product;

// function printProduct({ name, price, category, inStock }){
//     console.log(`Название: ${name}`);
//     console.log(`Цена: ${price}`);
//     console.log(`Категория: ${category}`);
//     console.log(`В наличие: ${inStock}`);
// }

// console.log(name, price, category, inStock);
// console.log();
// printProduct(product);

// console.log("Spread для массивов");

// const arr1 = [1, 2, 3];
// const arr2 = [4, 5, 6];

// const combined = [...arr1, ...arr2];
// console.log("Объединённый массив:", combined);

// const copy = [...arr1];
// console.log("Копия массива:", copy);

// const extended = [0, ...arr1, 8, 7];
// console.log("Расширенный массив:", extended);

// console.log("Spread для объектов");

// const person = {
//     name: "Ivan",
//     age: 30,
// };
// const address = {
//     city: "Saint-Petersburg",
//     street: "Nevskei prospect"
// };

// const fullInfo = { ...person, ...address };
// console.log("Полная информация:", fullInfo);

// const personCopy = {...person};
// console.log("Копия объекта:", personCopy);

// const updated = { ...person, age: 31, occupation: "Developer"};
// console.log("Обновленный объект:", updated);

// console.log("Rest оператор");

// function sum(...numbers) {
//     return numbers.reduce((total, num) => total + num, 0);
// }
// console.log("Сумма 1, 2, 3:", sum(1, 2, 3));
// console.log("Сумма 1, 2, 3, 4, 5, 6:", sum(1, 2, 3, 4, 5, 6));

// const numbers = [10, 20, 30, 40, 50];
// const [ first, second, ...rest ] = numbers;
// console.log("Первое число:", first);
// console.log("Второе число:", second);
// console.log("Остальные числа:", rest);

// const arr1 = [10, 20, 30, 40, 50];
// const arr2 = [60, 70, 80, 90, 100];
// const arr3 = [...arr1, ...arr2];

// function findMax(...rest){
//     return rest.reduce((maxNum, num) => maxNum > num ? maxNum : num);
// }

// console.log(findMax(...arr1, ...arr2));
// console.log(arr3);

// import { greet, add, PI } from "./utils.js";

// console.log("Модули");
// console.log(greet("Алексей"));
// console.log("5 + 3 =", add(5, 3));
// console.log("Значение PI:", PI);

// import { multiply as умножить } from "./utils.js";

// console.log("4 * 7 =", умножить(4, 7));

// import * as Utils from "./utils.js";

// console.log(Utils.greet("Мария"));
// console.log("Умножение:", Utils.multiply(3, 9));

// import { square, cube, E } from "./math.js";

// console.log(square(3));
// console.log(cube(5));
// console.log(E);

// console.log("Промисы");

// const simplePromise = new Promise((resolve, reject) => {
//     const success = true;
//     if (success) {
//         resolve("Операция выполнена успешна!");
//     } else {
//         resolve("Произошла ошибка!");
//     }
// });

// simplePromise
//     .then((result) => console.log("Результат:", result))
//     .catch((error) => console.log("Ошибка:", error));

function delay(ms) {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve(`прошло ${ms} миллисекунды`);
        }, ms);
    });
}

// delay(1000)
//     .then((message) => console.log(message));

// function fetchUserData(userId) {
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             if (userId > 0) {
//                 resolve({
//                     id: userId,
//                     name: "Ivan Ivanov",
//                     email: "ivan@example.com",
//                 });
//             } else {
//                 reject("Неверный ID пользователя");
//             }
//         }, 1500);
//     });
// }

// fetchUserData(1)
//     .then((user) => console.log("Пользователь:", user))
//     .catch((error) => console.log("Ошибка:", error));

// function step1() {
//     return new Promise((resolve) => {
//         setTimeout(() => resolve("Шаг 1 завершён"), 500);
//     });
// }

// function step2(PreviousResult) {
//     return new Promise((resolve) => {
//         setTimeout(() => resolve(`${PreviousResult} -> Шаг 2 завершён`), 500);
//     });
// }

// function step3(PreviousResult) {
//     return new Promise((resolve) => {
//         setTimeout(() => resolve(`${PreviousResult} -> Шаг 3 завершён`), 500);
//     });
// }

// step1()
//     .then((result1) => step2(result1))
//     .then((result2) => step3(result2))
//     .then((finalResult) => console.log("Финальный результат:", finalResult))
//     .catch((error) => console.log("Ошибка:", error));

// function checkInventory(InStock) {
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             if (InStock > 0) {
//                 resolve("Товар есть в наличие");
//             } else {
//                 reject("Товара нет в наличие");
//             }
//         }, 500);
//     });
// }

// checkInventory(100)
//     .then((result) => console.log(result))
//     .catch((error) => console.log(error));

// checkInventory(0)
//     .then((result) => console.log(result))
//     .catch((error) => console.log(error));

// console.log("Async/Await");

// async function greet() {
//     return "Привет!";
// }
// greet().then((message) => console.log(message));

// function getWeather() {
//     return new Promise((resolve) => {
//         setTimeout(() => {
//             resolve({ temp: 22, condition: "Солнечно" });
//         }, 1000);
//     });
// }

// async function showWeather() {
//     console.log("Загрузка погоды...");
//     const weather = await getWeather();
//     console.log(`Температура: ${weather.temp}℃, ${weather.condition}`);
// }

// showWeather();

// async function fetchData(shouldFail) {
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             if (shouldFail) {
//                 reject("Ошибка при загрузке данных");
//             } else {
//                 resolve({ data: "Важные данные" });
//             }
//         }, 800);
//     });
// }

// async function getData() {
//     try {
//         const result = await fetchData(false);
//         console.log("Успешно:", result.data);

//         const failedResult = await fetchData(true);
//         console.log("Это не выполнится");
//     } catch (error) {
//         console.log("Поймана ошибка:", error);
//     }
// }

// getData();

// async function cookDinner() {
//     console.log("Начинаем готовить...");

//     const pasta = await delay(1000).then(() => "Паста готова");
//     console.log(pasta);

//     const sauce = await delay(500).then(() => "Соус готов");
//     console.log(sauce);

//     const salad = await delay(700).then(() => "Салат готов");
//     console.log(salad);

//     return "Ужин готов!";
// }

// cookDinner().then((result) => console.log(result));


// async function cookDinnerFast() {
//     console.log("Готовим всё одновременно...");

//     const [pasta, sauce, salad] = await Promise.all([
//         delay(1000).then(() => "Паста готова"),
//         delay(500).then(() => "Соус готов"),
//         delay(700).then(() => "Салат готов"),
//     ]);

//     console.log(pasta,sauce, salad);
//     return "Ужин готов быстрее!";
// }

// cookDinnerFast().then((result) => console.log(result));


// async function checkInStock(inStock, count){
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             if (inStock < count) {
//                 reject(`На складе недостаточно товара! Всего ${inStock} шт.`);
//             } else if (inStock > 0) {
//                 resolve("Товар есть на складе");
//             } else {
//                 reject("Товара нет на складе!");
//             }
//         }, 800);
//     });
    
// }

// async function countPrice(price, count) {
//     return new Promise(resolve => {
//         setTimeout(() => {
//             resolve(`Стоимость за 1 шт. = ${price} \nЗа ${count} шт. = ${price * count}`);
//         }, 700);
//     });
// }

// async function processOrder(inStock, price, count) {
//     try {
//         console.log("Начало проверки");
//         const stock = await checkInStock(inStock, count);
//         console.log(stock);

//         console.log("Расчёт стоимости...");
//         const resultPrice = await countPrice(price, count);
//         console.log(resultPrice);

//         console.log("Ожидание подтверждения заказа...")
//         await delay(1000);
//         console.log("Заказ подтверждён!");
//     } catch (error) {
//         console.log(`Ошибка: ${error}`)
//     }

// }

// const product = {
//     name: "Milk",
//     price: 15,
//     inStock: 100,
// };

// processOrder(product.inStock, product.price, 10)


// console.log("Fetch API");

// async function getUsers() {
//     try {
//         const response = await fetch("https://jsonplaceholder.typicode.com/users");
//         if (!response.ok) {
//             throw new Error(`HTTP ошибка! Статус: ${response.status}`);
//         }

//         const users = await response.json();
//         console.log("Первые 3 пользователя");
//         users.slice(0, 3).forEach((user) => {
//             console.log(`- ${user.name} (${user.email})`);
//         });
//     } catch (error) {
//         console.log("Ошибка загрузки данных пользователей:", error.message);
//     }
// }

// getUsers();

// async function getUserById(id) {
//     try {
//         const response = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`);
//         const user = await response.json();
//         console.log(`Пользователь #${id}`);
//         console.log(`Имя: ${user.name}`);
//         console.log(`Город: ${user.address.city}`);
//         console.log(`Компания: ${user.company.name}`);
//     } catch (error) {
//         console.log("Ошибка:", error.message);
//     }
// }

// getUserById(1);

// async function createPost() {
//     try {
//         const newPost = {
//             title: "Моя первая запись",
//             body: "Это содержание моей первой записи в блоге",
//             usersId: 1,
//         };

//         const response = await fetch("https://jsonplaceholder.typicode.com/posts", {
//             method: "POST",
//             headers: {
//                 "Content-Type": "application/json",
//             },
//             body: JSON.stringify(newPost),
//         });

//         const createdPost = await response.json();
//         console.log("Создана новая запись:");
//         console.log("ID:", createdPost.id);
//         console.log("Заголовок:", createdPost.title);
//     } catch (error) {
//         console.log("Ошибка при создание записи:", error.message);
//     }
// }

// createPost();

// console.log("Optional Chaining");

// const user1 = {
//     name: "Андрей",
//     address: {
//         city: "Волжский",
//         street: "Пушкина",
//     },
// };

// const user2 = {
//     name: "Дмитрий",
// };

// const city = user2.address.city;
// console.log(city);

// const city1 = user2.address && user2.address.city;
// console.log("Город (старый способ):", city1);

// const city2 = user2.address?.city;
// console.log("Город (новый способ):", city2);

// const street = user1.address?.street;
// console.log("Улица:", street);

// const admin = {
//     name: "Администратор",
//     Permissions: {
//         canDelete: () => true,
//     },
// };

// const guest = {
//     name: "Гость",
// };

// console.log("Админ может удалять?", admin.Permissions?.canDelete?.());
// console.log("Гость может удалять?", guest.Permissions?.canDelete?.());

// const company = {
//     name: "tech Corp",
//     employess: [
//         {name: "Надежда", role: "Developer"},
//         {name: "Анна", role: "Designer"},
//     ],
// };

// const startup = {
//     name: "New Startup",
// };

// console.log("Первый сотрудник:", company.employess?.[0]?.name);
// console.log("Первый сотрудник стартапа:", startup.employess?.[0]?.name);

// console.log("Nullish Coalescing");

// const value1 = 0;
// const value2 = "";
// const value3 = false;
// const value4 = null;
// const value5 = undefined;

// console.log(`value1 || "default":`, value1 || "default");
// console.log(`value2 || "default":`, value2 || "default");
// console.log(`value3 || "default":`, value3 || "default");

// console.log(`value1 ?? "default":`, value1 ?? "default");
// console.log(`value2 ?? "default":`, value2 ?? "default");
// console.log(`value3 ?? "default":`, value3 ?? "default");
// console.log(`value4 ?? "default":`, value4 ?? "default");
// console.log(`value5 ?? "default":`, value5 ?? "default");

// function displayUserSettings(settings){
//     const theme = settings?.theme ?? "light";
//     const fontSize = settings?.fontSize ?? 14;
//     const notifications = settings?.notifications ?? true;

//     console.log("Настройка пользователя:");
//     console.log("Тема:", theme);
//     console.log("Размер шрифта:", fontSize);
//     console.log("Уведомление:", notifications);
// }

// displayUserSettings({ theme: "dark", fontSize: 16 })
// console.log();
// displayUserSettings({ notifications: false })
// console.log();
// displayUserSettings({})

// const apiResponse = {
//     data: {
//         user: {
//             profile: {
//                 settings: {
//                     language: "ru"
//                 },
//             },
//         },
//     },
// };

// const language = apiResponse?.data?.user?.profile?.settings?.language ?? "en";
// console.log("Язык:", language);

// const emptyResponse = {};
// const defaultLanguage = emptyResponse?.data?.user?.profile?.settings?.language ?? "en";
// console.log("Язык по умолчанию:", defaultLanguage);

