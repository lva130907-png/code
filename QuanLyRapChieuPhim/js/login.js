const loginForm = document.getElementById("login-form");
const emailInput = document.getElementById("email-input");
const passwordInput = document.getElementById("password-input");
const emailError = document.getElementById("email-error");
const passwordError = document.getElementById("password-error");
const toastContainer = document.getElementById("toast-container");

function isEmailValid(email) {
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailPattern.test(email);
}

function isPasswordValid(password) {
  const passwordPattern = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;
  return passwordPattern.test(password);
}

function clearErrors() {
  emailError.textContent = "";
  passwordError.textContent = "";
  emailInput.classList.remove("input-error");
  passwordInput.classList.remove("input-error");
}

function setError(fieldName, message) {
  if (fieldName === "email") {
    emailError.textContent = message;
    emailInput.classList.add("input-error");
  }

  if (fieldName === "password") {
    passwordError.textContent = message;
    passwordInput.classList.add("input-error");
  }
}

function showSuccessToast(title, message) {
  const toastElement = document.createElement("div");
  toastElement.className = "toast";
  toastElement.innerHTML = `
    <div class="toast-icon">✅</div>
    <div>
      <span class="toast-title">${title}</span>
      <span class="toast-msg">${message}</span>
    </div>
  `;

  if (toastContainer.children.length >= 4) {
    toastContainer.removeChild(toastContainer.firstChild);
  }

  toastContainer.appendChild(toastElement);

  setTimeout(() => {
    toastElement.style.transform = "translateX(0)";
    toastElement.style.opacity = "1";
  }, 50);

  setTimeout(() => {
    toastElement.style.transform = "translateX(120%)";
    toastElement.style.opacity = "0";
    setTimeout(() => toastElement.remove(), 300);
  }, 2000);
}

function handleLogin() {
  clearErrors();

  const emailValue = emailInput.value.trim();
  const passwordValue = passwordInput.value.trim();

  let hasError = false;

  // Validate email
  if (emailValue === "") {
    setError("email", "Vui lòng nhập email.");
    hasError = true;
  } else if (!isEmailValid(emailValue)) {
    setError("email", "Email không hợp lệ.");
    hasError = true;
  }

  // Validate password
  if (passwordValue === "") {
    setError("password", "Vui lòng nhập mật khẩu.");
    hasError = true;
  } else if (passwordValue.length < 8) {
    setError("password", "Mật khẩu phải có ít nhất 8 ký tự.");
    hasError = true;
  } else if (!isPasswordValid(passwordValue)) {
    setError("password", "Mật khẩu cần có chữ hoa, chữ thường và số.");
    hasError = true;
  }

  // Hiện hết lỗi rồi mới dừng
  if (hasError) return;

  const userList = JSON.parse(localStorage.getItem("users")) || [];
  let matchedUser = null;

  for (let i = 0; i < userList.length; i += 1) {
    const oneUser = userList[i];
    if (oneUser.email === emailValue && oneUser.password === passwordValue) {
      matchedUser = oneUser;
      break;
    }
  }

  if (!matchedUser) {
    setError("email", "Email hoặc mật khẩu không chính xác.");
    setError("password", "Email hoặc mật khẩu không chính xác.");
    return;
  }

  localStorage.setItem("currentUser", JSON.stringify(matchedUser));
  showSuccessToast("Đăng nhập thành công", "Đang chuyển hướng...");

  const isAdminUser =
    matchedUser.role === "admin" ||
    matchedUser.isAdmin === true ||
    matchedUser.email === "admin@rikkei.edu.vn";

  setTimeout(() => {
    window.location.href = isAdminUser ? "admin.html" : "index.html";
  }, 1200);
}

loginForm.addEventListener("submit", function (event) {
  event.preventDefault();
  handleLogin();
});