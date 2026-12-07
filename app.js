
const express = require('express');
const Joi = require('joi');

const app = express();
const PORT = 3000;

app.set('view engine', 'pug');

app.use(express.urlencoded({ extended: false }));

const tasks = [];

const taskSchema = Joi.object({
  title: Joi.string().trim().min(3).max(50).required()
});

app.get('/', (req, res) => {
  res.render('index', { tasks });
});

app.post('/add', (req, res) => {
  const { error, value } = taskSchema.validate(req.body || {});

  if (error) {
    return res.status(400).render('index', {
      tasks,
      error: 'Назва має містити від 3 до 50 символів'
    });
  }

  tasks.push(value.title);
  res.redirect('/');
});

app.post('/delete/:index', (req, res) => {
  const index = Number(req.params.index);

  if (Number.isInteger(index) && index >= 0 && index < tasks.length) {
    tasks.splice(index, 1);
  }

  res.redirect('/');
});

app.listen(PORT, () => {
  console.log(`Сервер працює: http://localhost:${PORT}`);
});
