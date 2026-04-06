const loginUrl = "./login.html";
const cssUrl = "./logout.css";

const logoutBtn = Array.from(document.querySelectorAll(".btn-login")).find((btn) =>
  (btn.textContent || "").toLowerCase().includes("đăng xuất")
);

if (!document.querySelector('link[href="./logout.css"]')) {
  const link = document.createElement("link");
  link.rel = "stylesheet";
  link.href = cssUrl;
  document.head.appendChild(link);
}

function showLogoutModal() {
  if (document.getElementById("logout-overlay")) return;

  const overlay = document.createElement("div");
  overlay.id = "logout-overlay";
  overlay.className = "logout-overlay";
  overlay.innerHTML = `
    <div class="logout-modal">
      <h3 class="logout-title">Xác nhận đăng xuất</h3>
      <p class="logout-message">Bạn có chắc chắn muốn đăng xuất không?</p>
      <div class="logout-actions">
        <button id="cancelLogout" class="logout-btn cancel-btn">Hủy</button>
        <button id="okLogout" class="logout-btn ok-btn">OK</button>
      </div>
    </div>`;
  document.body.appendChild(overlay);

  document.getElementById("cancelLogout").onclick = function () { overlay.remove(); };
  document.getElementById("okLogout").onclick = function () { window.location.href = loginUrl; };
  overlay.onclick = function (e) { if (e.target === overlay) overlay.remove(); };
}

if (logoutBtn) logoutBtn.onclick = function (e) { e.preventDefault(); showLogoutModal(); };
