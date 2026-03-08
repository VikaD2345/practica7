const bcrypt = require('bcrypt');
const { nanoid } = require('nanoid');
const { users } = require('../data/store');

async function register(req, res) {
  const { email, first_name, last_name, password } = req.body;
  if (!email || !first_name || !last_name || !password)
    return res.status(400).json({ error: 'Все поля обязательны' });

  if (users.find(u => u.email === email))
    return res.status(400).json({ error: 'Email уже занят' });

  const hashedPassword = await bcrypt.hash(password, 10);
  const newUser = { id: nanoid(), email, first_name, last_name, hashedPassword };
  users.push(newUser);
  res.status(201).json({ id: newUser.id, email, first_name, last_name });
}

async function login(req, res) {
  const { email, password } = req.body;
  if (!email || !password)
    return res.status(400).json({ error: 'email и password обязательны' });

  const user = users.find(u => u.email === email);
  if (!user) return res.status(404).json({ error: 'Пользователь не найден' });

  const isAuth = await bcrypt.compare(password, user.hashedPassword);
  if (isAuth) res.status(200).json({ login: true });
  else res.status(401).json({ error: 'Неверный пароль' });
}

module.exports = { register, login };
