// Lưu user localStorage (demo, chưa có backend)
const USERS_KEY = "momo_users";
const CURRENT_USER = "momo_current_user";

document.addEventListener("DOMContentLoaded", () => {
  const path = window.location.pathname;

  if (path.includes("register")) setupRegister();
  else if (path.includes("login")) setupLogin();
});

function setupRegister() {
  const btn = document.getElementById("registerBtn");
  const msg = document.getElementById("regMsg");
  btn.addEventListener("click", () => {
    const u = document.getElementById("regUser").value.trim();
    const p = document.getElementById("regPass").value.trim();
    if (!u || !p) return msg.textContent = "⚠️ Nhập đầy đủ thông tin!";
    let users = JSON.parse(localStorage.getItem(USERS_KEY) || "[]");
    if (users.find(x => x.username === u)) {
      msg.textContent = "❌ Tài khoản đã tồn tại!";
      return;
    }
    users.push({ username: u, password: p });
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
    msg.textContent = "✅ Tạo tài khoản thành công!";
    setTimeout(() => window.location = "login.html", 1000);
  });
}

function setupLogin() {
  const btn = document.getElementById("loginBtn");
  const msg = document.getElementById("loginMsg");
  btn.addEventListener("click", () => {
    const u = document.getElementById("loginUser").value.trim();
    const p = document.getElementById("loginPass").value.trim();
    let users = JSON.parse(localStorage.getItem(USERS_KEY) || "[]");
    const user = users.find(x => x.username === u && x.password === p);
    if (user) {
      localStorage.setItem(CURRENT_USER, u);
      window.location = "index.html";
    } else msg.textContent = "❌ Sai tên đăng nhập hoặc mật khẩu!";
  });
}
