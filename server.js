const express = require('express');
const path = require('path');
const fs = require('fs');

const app = express();
const dbPath = path.join(__dirname, 'db.json');

// Thiết lập EJS
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Public folder cho static files
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.json());

// Hàm đọc và ghi người dùng từ db.json
function readUsers() {
  const data = JSON.parse(fs.readFileSync(dbPath, 'utf8'));
  return data.users || [];
}

function writeUsers(users) {
  const data = JSON.parse(fs.readFileSync(dbPath, 'utf8'));
  data.users = users;
  fs.writeFileSync(dbPath, JSON.stringify(data, null, 2));
}

// Trang chính
app.get('/', (req, res) => {
  const products = [
    { name: 'Sản phẩm A', description: 'Mô tả A', price: 1000000, image: '/img/a.jpg' },
    { name: 'Sản phẩm B', description: 'Mô tả B', price: 2000000, image: '/img/b.jpg' },
    { name: 'Sản phẩm C', description: 'Mô tả C', price: 3000000, image: '/img/c.jpg' }
  ];
  res.render('home', { products });
});

// API Đăng ký
app.post('/users/register', (req, res) => {
  const { email, password } = req.body;
  let users = readUsers();

  if (users.find(u => u.email === email)) {
    return res.status(400).json({ message: 'Email đã tồn tại' });
  }

  const newUser = {
    id: Date.now().toString(),
    email,
    password,
    cart: [],
    balance: 0
  };

  users.push(newUser);
  writeUsers(users);

  res.status(200).json({ message: 'Đăng ký thành công' });
});

// API Đăng nhập
app.post('/users/login', (req, res) => {
  const { email, password } = req.body;
  const users = readUsers();

  const user = users.find(u => u.email === email && u.password === password);
  if (!user) {
    return res.status(401).json({ message: 'Sai tài khoản hoặc mật khẩu' });
  }

  res.json({ token: 'fake-jwt-token', message: 'Đăng nhập thành công' });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server đang chạy ở http://localhost:${PORT}`);
});
