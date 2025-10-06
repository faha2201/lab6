const users = [
  { login: "admin", password: "1234", name: "Админ" },
  { login: "user1", password: "qwerty", name: "фаха" },
  { login: "user2", password: "abcd", name: "тима" },
  { login: "guest", password: "0000", name: "Гость" },
  { login: "test", password: "test", name: "Тестовый пользователь" },
];

const loginInput = document.getElementById('login');
const passwordInput = document.getElementById('password');
const message = document.getElementById('message');
const button = document.getElementById('loginBtn');

button.addEventListener('click', () => {
  const loginValue = loginInput.value.trim();
  const passwordValue = passwordInput.value.trim();

  const user = users.find(u => u.login === loginValue && u.password === passwordValue);

  if (user) {
    message.style.color = "green";
    message.textContent = `Добро пожаловать, ${user.name}! 🎉`;
  } else {
    message.style.color = "red";
    message.textContent = "Ошибка: неверный логин или пароль.";
  }
});
