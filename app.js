// Підключаємо бібліотеки
const express = require('express');
const Joi = require('joi');

const app = express();
const PORT = 3000;

// Pug відповідає за HTML-сторінки (шаблони лежать у папці views)
app.set('view engine', 'pug');

// Дозволяє читати дані, які надіслала HTML-форма (req.body)
app.use(express.urlencoded({ extended: false }));

// Список справ зберігається в масиві (після перезапуску сервера очищується)
const tasks = [];

// Схема Joi: назва справи - рядок від 3 до 50 символів
const taskSchema = Joi.object({
  title: Joi.string().trim().min(3).max(50).required()
});

// Головна сторінка: показуємо список
app.get('/', (req, res) => {
  res.render('index', { tasks });
});

// Додавання нової справи
app.post('/add', (req, res) => {
  const { error, value } = taskSchema.validate(req.body || {});

  // Якщо дані неправильні, показуємо помилку
  if (error) {
    return res.status(400).render('index', {
      tasks,
      error: 'Назва має містити від 3 до 50 символів'
    });
  }

  tasks.push(value.title);
  res.redirect('/');
});

// Видалення справи за її номером у масиві
app.post('/delete/:index', (req, res) => {
  const index = Number(req.params.index);

  // Видаляємо тільки якщо такий номер є в списку
  if (Number.isInteger(index) && index >= 0 && index < tasks.length) {
    tasks.splice(index, 1);
  }

  res.redirect('/');
});

// Запускаємо сервер
app.listen(PORT, () => {
  console.log(`Сервер працює: http://localhost:${PORT}`);
});
