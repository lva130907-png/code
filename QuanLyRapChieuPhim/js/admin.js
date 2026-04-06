const KEY = "rikkei_movies";
let movies = JSON.parse(localStorage.getItem(KEY)) || [];
let currentPage = 1;
let perPage = 5;
let currentFilter = "all";
let currentSearch = "";
let editingId = null;
let deleteMovieId = null;

const TICKET_KEY = "rikkei_tickets";
let tickets = JSON.parse(localStorage.getItem(TICKET_KEY)) || [];
let ticketPage = 1;
let ticketPerPage = 5;
let ticketSearchText = "";
let editingTicketId = null;
let cancelTicketTargetId = null;

if (movies.length === 0) {
  const currentDate = new Date();

  movies = [
    {
      id: 1,
      name: "Dune: Part Two",
      genre: "Khoa học viễn tưởng",
      duration: 166,
      releaseDate: "2024-04-07",
      status: "Đang chiếu",
      price: 90000,
      poster: "../assets/images/Dune Poster.png",
      desc: "Hành trình sử thi tiếp diễn",
    },
    {
      id: 2,
      name: "Kung Fu Panda 4",
      genre: "Hoạt hình",
      duration: 94,
      releaseDate: "2024-03-08",
      status: "Đang chiếu",
      price: 75000,
      poster: "../assets/images/Kung Fu Panda Poster.png",
      desc: "Po trở lại",
    },
    {
      id: 3,
      name: "Godzilla x Kong",
      genre: "Hành động",
      duration: 115,
      releaseDate: "2024-03-29",
      status: "Đã chiếu",
      price: 95000,
      poster: "../assets/images/Godzilla Poster.png",
      desc: "Cuộc chiến của hai quái vật",
    },
    {
      id: 4,
      name: "Mai",
      genre: "Tình cảm",
      duration: 131,
      releaseDate: "2024-02-10",
      status: "Sắp chiếu",
      price: 80000,
      poster: "../assets/images/Mai Poster.png",
      desc: "Tình yêu tuyệt vời",
    },
    {
      id: 5,
      name: "Exhuma",
      genre: "Kinh dị",
      duration: 134,
      releaseDate: "2024-03-15",
      status: "Đang chiếu",
      price: 85000,
      poster: "../assets/images/Exhuma Poster.png",
      desc: "Bí mật bị chôn dưới lòng đất",
    },
    {
      id: 6,
      name: "Super Mario Thiên Hà",
      genre: "Hoạt hình",
      duration: 92,
      releaseDate: "2026-04-01",
      status: "Đang chiếu",
      price: 75000,
      poster: "../assets/images/Exhuma Poster.png",
      desc: "Mario phiêu lưu trong thiên hà",
    },
    {
      id: 7,
      name: "Thunderbolts",
      genre: "Siêu anh hùng",
      duration: 140,
      releaseDate: "2025-05-02",
      status: "Đang chiếu",
      price: 115000,
      poster: "../assets/images/Mai Poster.png",
      desc: "Biệt đội phản anh hùng thực hiện nhiệm vụ nguy hiểm.",
    },
    {
      id: 8,
      name: "Snow White",
      genre: "Gia đình",
      duration: 120,
      releaseDate: "2025-03-21",
      status: "Đang chiếu",
      price: 90000,
      poster: "../assets/images/Kung Fu Panda Poster.png",
      desc: "Phiên bản live-action của nàng Bạch Tuyết.",
    },
    {
      id: 9,
      name: "Minecraft",
      genre: "Phiêu lưu",
      duration: 110,
      releaseDate: "2025-04-04",
      status: "Đang chiếu",
      price: 95000,
      poster: "../assets/images/Godzilla Poster.png",
      desc: "Thế giới Minecraft bước lên màn ảnh rộng.",
    },
    {
      id: 10,
      name: "Doraemon: Nobita's Earth Symphony",
      genre: "Hoạt hình",
      duration: 115,
      releaseDate: "2024-05-24",
      status: "Đang chiếu",
      price: 75000,
      poster: "../assets/images/Exhuma Poster.png",
      desc: "Doraemon và Nobita trong chuyến phiêu lưu âm nhạc.",
    },
    {
      id: 11,
      name: "Detective Conan: The Million-dollar Pentagram",
      genre: "Trinh thám",
      duration: 110,
      releaseDate: "2024-04-12",
      status: "Đang chiếu",
      price: 80000,
      poster: "../assets/images/Mai Poster.png",
      desc: "Vụ án mới liên quan đến kho báu bí ẩn.",
    },
    {
      id: 12,
      name: "The First Omen",
      genre: "Kinh dị",
      duration: 119,
      releaseDate: "2024-04-05",
      status: "Đang chiếu",
      price: 85000,
      poster: "../assets/images/Kung Fu Panda Poster.png",
      desc: "Nguồn gốc thế lực tà ác được hé lộ.",
    },
    {
      id: 13,
      name: "Civil War",
      genre: "Hành động",
      duration: 109,
      releaseDate: "2024-04-12",
      status: "Sắp chiếu",
      price: 90000,
      poster: "../assets/images/Godzilla Poster.png",
      desc: "Nước Mỹ rơi vào nội chiến trong tương lai.",
    },
    {
      id: 14,
      name: "Abigail",
      genre: "Kinh dị",
      duration: 109,
      releaseDate: "2024-04-19",
      status: "Đang chiếu",
      price: 85000,
      poster: "../assets/images/Exhuma Poster.png",
      desc: "Con tin hóa ra là thứ đáng sợ hơn.",
    },
    {
      id: 15,
      name: "The Fall Guy",
      genre: "Hành động",
      duration: 126,
      releaseDate: "2024-05-03",
      status: "Đang chiếu",
      price: 95000,
      poster: "../assets/images/Mai Poster.png",
      desc: "Cascadeur bị cuốn vào âm mưu nguy hiểm.",
    },
    {
      id: 16,
      name: "Michael",
      genre: "Tiểu sử",
      duration: 138,
      releaseDate: "2026-04-26",
      status: "Sắp chiếu",
      price: 100000,
      poster: "../assets/images/Kung Fu Panda Poster.png",
      desc: "Cuộc đời của Michael Jackson",
    },
    {
      id: 17,
      name: "Đại Tiệc Trăng Máu 8",
      genre: "Hài",
      duration: 110,
      releaseDate: "2026-04-30",
      status: "Sắp chiếu",
      price: 85000,
      poster: "../assets/images/Godzilla Poster.png",
      desc: "Tiệc tối lạnh người",
    },
    {
      id: 18,
      name: "Heo Năm Móng",
      genre: "Kinh dị",
      duration: 105,
      releaseDate: "2026-04-30",
      status: "Sắp chiếu",
      price: 80000,
      poster: "../assets/images/Exhuma Poster.png",
      desc: "Bí ẩn trong rừng sâu",
    },
    {
      id: 19,
      name: "Toy Story 5",
      genre: "Hoạt hình",
      duration: 95,
      releaseDate: "2026-05-15",
      status: "Sắp chiếu",
      price: 80000,
      poster: "../assets/images/Mai Poster.png",
      desc: "Cuộc phiêu lưu tiếp tục của đồ chơi",
    },
    {
      id: 20,
      name: "Moana 2",
      genre: "Hoạt hình",
      duration: 114,
      releaseDate: "2026-06-20",
      status: "Sắp chiếu",
      price: 75000,
      poster: "../assets/images/Kung Fu Panda Poster.png",
      desc: "Hành trình trên biển tiếp tục",
    },
    {
      id: 21,
      name: "Frozen 3 - Nữ Hoàng Băng Giá 3",
      genre: "Hoạt hình",
      duration: 120,
      releaseDate: "2026-07-10",
      status: "Sắp chiếu",
      price: 80000,
      poster: "../assets/images/Godzilla Poster.png",
      desc: "Elsa và Anna trở lại",
    },
    {
      id: 22,
      name: "Avatar 4",
      genre: "Khoa học viễn tưởng",
      duration: 185,
      releaseDate: "2026-12-18",
      status: "Sắp chiếu",
      price: 130000,
      poster: "../assets/images/Exhuma Poster.png",
      desc: "Thế giới Pandora lần thứ tư",
    },
    {
      id: 23,
      name: "Thám Tử Kiên 2: Lời Nguyền Hoàng Kim",
      genre: "Chính kịch",
      duration: 115,
      releaseDate: "2026-05-30",
      status: "Sắp chiếu",
      price: 85000,
      poster: "../assets/images/Mai Poster.png",
      desc: "Phần tiếp của thám tử Kiên",
    },
    {
      id: 24,
      name: "Avengers: Ngày Tận Thế",
      genre: "Siêu anh hùng",
      duration: 180,
      releaseDate: "2026-11-06",
      status: "Sắp chiếu",
      price: 125000,
      poster: "../assets/images/Kung Fu Panda Poster.png",
      desc: "Cuộc chiến cuối cùng của Avengers",
    },
  ];

  function updateMovieStatus() {
    const today = new Date();

    movies.forEach((movie, index) => {
      if (index > 4) {
        const releaseDate = new Date(movie.releaseDate);
        const endDate = new Date(releaseDate);
        endDate.setDate(endDate.getDate() + 30);

        if (today < releaseDate) {
          movie.status = "Sắp chiếu";
        } else if (today <= endDate) {
          movie.status = "Đang chiếu";
        } else {
          movie.status = "Đã chiếu";
        }
      }
    });
  }

  updateMovieStatus();
  setInterval(updateMovieStatus, 60000);

  saveMovies();
}

function saveTickets() {
  localStorage.setItem(TICKET_KEY, JSON.stringify(tickets));
}

function layVeMau5Ve() {
  return [
    {
      id: 1001,
      ticketCode: "VE-1001",
      customerName: "Nguyễn Văn A",
      customerPhone: "0987654321",
      movieId: 1,
      movieTitle: "Dune: Hành Tinh Cát - Phần 2",
      showDate: "2024-03-15",
      showTime: "10:00",
      seats: ["F12", "F13"],
      seatCount: 2,
      pricePerSeat: 90000,
      totalAmount: 180000,
      paymentMethod: 0,
      paymentStatus: true,
      createdAt: "2024-03-10T14:30:00.000Z",
      note: "Khách yêu cầu ghế gần lối đi",
      statusDisplay: "Đã Thanh Toán",
      cancelled: false,
    },
    {
      id: 1002,
      ticketCode: "VE-1002",
      customerName: "Trần Thị B",
      customerPhone: "0912345678",
      movieId: 4,
      movieTitle: "Mai",
      showDate: "2024-03-16",
      showTime: "13:30",
      seats: ["G5"],
      seatCount: 1,
      pricePerSeat: 90000,
      totalAmount: 90000,
      paymentMethod: 1,
      paymentStatus: false,
      createdAt: "2024-03-10T15:00:00.000Z",
      note: "",
      statusDisplay: "Chờ xử lý",
      cancelled: false,
    },
    {
      id: 1003,
      ticketCode: "VE-1003",
      customerName: "Lê Văn C",
      customerPhone: "0909888777",
      movieId: 2,
      movieTitle: "Kung Fu Panda 4",
      showDate: "2024-03-17",
      showTime: "19:00",
      seats: ["H10", "H11", "H12"],
      seatCount: 3,
      pricePerSeat: 90000,
      totalAmount: 270000,
      paymentMethod: 0,
      paymentStatus: true,
      createdAt: "2024-03-10T16:00:00.000Z",
      note: "Combo bắp nước tặng kèm",
      statusDisplay: "Đã Thanh Toán",
      cancelled: false,
    },
    {
      id: 1004,
      ticketCode: "VE-1004",
      customerName: "Phạm Minh D",
      customerPhone: "0933111222",
      movieId: 5,
      movieTitle: "Exhuma: Quật Mộ Trùng Ma",
      showDate: "2024-03-14",
      showTime: "21:45",
      seats: ["E8"],
      seatCount: 1,
      pricePerSeat: 90000,
      totalAmount: 90000,
      paymentMethod: 0,
      paymentStatus: false,
      createdAt: "2024-03-09T10:00:00.000Z",
      note: "Khách hủy do bận đột xuất",
      statusDisplay: "Đã hủy",
      cancelled: true,
    },
    {
      id: 1005,
      ticketCode: "VE-1005",
      customerName: "Hoàng Yến E",
      customerPhone: "0977111222",
      movieId: 3,
      movieTitle: "Godzilla x Kong: Đế Chế Mới",
      showDate: "2024-03-18",
      showTime: "09:15",
      seats: ["D4", "D5"],
      seatCount: 2,
      pricePerSeat: 90000,
      totalAmount: 180000,
      paymentMethod: 1,
      paymentStatus: false,
      createdAt: "2024-03-11T09:00:00.000Z",
      note: "Chờ xác nhận thanh toán chuyển khoản",
      statusDisplay: "Chờ xử lý",
      cancelled: false,
    },
  ];
}

var MAU_VE_PHIEN = "mau_5ve_json_2024";
if (localStorage.getItem("rikkei_ve_mau_phien") !== MAU_VE_PHIEN) {
  tickets = layVeMau5Ve();
  saveTickets();
  localStorage.setItem("rikkei_ve_mau_phien", MAU_VE_PHIEN);
}

// id ô input trong HTML — form THÊM
const addInputId = {
  name: "addName",
  genre: "addGenre",
  duration: "addDuration",
  releaseDate: "addDate",
  status: "addStatus",
  price: "addPrice",
  poster: "addPoster",
  desc: "addDesc",
};

// id ô input trong HTML — form SỬA
const editInputId = {
  name: "editName",
  genre: "editGenre",
  duration: "editDuration",
  releaseDate: "editDate",
  status: "editStatus",
  price: "editPrice",
  poster: "editPoster",
  desc: "editDesc",
};

// Khi user gõ vào ô nào → biết đang là form thêm hay sửa + tên trường (để xóa lỗi đúng chỗ)
const inputIdToField = {
  addName: { form: "add", field: "name" },
  addGenre: { form: "add", field: "genre" },
  addDuration: { form: "add", field: "duration" },
  addDate: { form: "add", field: "releaseDate" },
  addStatus: { form: "add", field: "status" },
  addPrice: { form: "add", field: "price" },
  addPoster: { form: "add", field: "poster" },
  addDesc: { form: "add", field: "desc" },
  editName: { form: "edit", field: "name" },
  editGenre: { form: "edit", field: "genre" },
  editDuration: { form: "edit", field: "duration" },
  editDate: { form: "edit", field: "releaseDate" },
  editStatus: { form: "edit", field: "status" },
  editPrice: { form: "edit", field: "price" },
  editPoster: { form: "edit", field: "poster" },
  editDesc: { form: "edit", field: "desc" },
};

function errorLineId(form, field) {
  return "errLine_" + form + "_" + field;
}

// Lấy số từ giá
function parsePriceNumber(price) {
  if (price === "" || price === null || price === undefined) {
    return NaN;
  }
  if (typeof price === "number") {
    return price;
  }

  var s = String(price);
  s = s.replace(/\./g, "");
  s = s.replace(/,/g, "");
  s = s.replace(/\s/g, "");
  s = s.replace(/[^\d-]/g, "");

  if (s === "" || s === "-") {
    return NaN;
  }

  return parseInt(s, 10);
}

// Giữ đúng kiểu code cũ: mỗi ô một if, thông báo giống modal trước đây (bỏ icon HTML)
function validateMovie(data) {
  var err = {};

  if (!data.name || data.name.trim() === "") {
    err.name = "Tên phim không được để trống";
  }

  if (!data.genre || data.genre.trim() === "") {
    err.genre = "Thể loại không được để trống";
  }

  var duration = Number(data.duration);

  if (!data.duration || isNaN(duration) || duration <= 0) {
    err.duration = "Thời lượng không để trống và phải là số > 0";
  }

  if (!data.releaseDate) {
    err.releaseDate = "Ngày khởi chiếu không được để trống";
  } else {
    var dateOk = /^\d{4}-\d{2}-\d{2}$/.test(data.releaseDate);
    if (!dateOk) {
      err.releaseDate = "Ngày khởi chiếu không hợp lệ";
    }
  }

  if (!data.status || data.status === "") {
    err.status = "Trạng thái phim không được để trống";
  }

  var giaSo = parsePriceNumber(data.price);
  if (isNaN(giaSo) || giaSo < 1) {
    err.price = "Giá vé không được để trống và phải hợp lệ (> 0 VNĐ)";
  }

  if (!data.poster || data.poster.trim() === "") {
    err.poster = "URL ảnh bìa không được để trống";
  } else {
    var laBase64 = data.poster.indexOf("data:image/") === 0;
    var laLink =
      data.poster.indexOf("http://") === 0 ||
      data.poster.indexOf("https://") === 0 ||
      data.poster.indexOf("../") === 0;
    if (!laBase64 && !laLink) {
      err.poster =
        "URL ảnh bìa không hợp lệ (Phải là link hoặc ảnh tải lên)";
    }
  }

  if (!data.desc || data.desc.trim() === "") {
    err.desc = "Mô tả phim không được để trống";
  }

  return err;
}

// Tạo dòng chữ đỏ ngay sau ô input (chỉ tạo 1 lần, lần sau dùng lại)
function ensureErrorLineBelow(inputEl, form, field) {
  var id = errorLineId(form, field);
  var line = document.getElementById(id);
  if (!line) {
    line = document.createElement("p");
    line.id = id;
    line.style.margin = "6px 0 0";
    line.style.padding = "0";
    line.style.fontSize = "12px";
    line.style.color = "#f87171";
    inputEl.insertAdjacentElement("afterend", line);
  }
  return line;
}

function clearAddFormErrors() {
  for (var field in addInputId) {
    var idInput = addInputId[field];
    var input = document.getElementById(idInput);
    if (input) {
      input.style.borderColor = "";
      input.style.borderWidth = "";
      input.style.borderStyle = "";
    }
    var line = document.getElementById(errorLineId("add", field));
    if (line) {
      line.textContent = "";
    }
  }
}

function clearEditFormErrors() {
  for (var field in editInputId) {
    var idInput = editInputId[field];
    var input = document.getElementById(idInput);
    if (input) {
      input.style.borderColor = "";
      input.style.borderWidth = "";
      input.style.borderStyle = "";
    }
    var line = document.getElementById(errorLineId("edit", field));
    if (line) {
      line.textContent = "";
    }
  }
}

function showFormErrors(form, errObj) {
  if (form === "add") {
    clearAddFormErrors();
    var map = addInputId;
  } else {
    clearEditFormErrors();
    var map = editInputId;
  }

  for (var field in errObj) {
    var msg = errObj[field];
    if (!msg) {
      continue;
    }
    var idInput = map[field];
    var input = document.getElementById(idInput);
    if (!input) {
      continue;
    }
    input.style.borderColor = "#ef4444";
    input.style.borderWidth = "1px";
    input.style.borderStyle = "solid";
    var line = ensureErrorLineBelow(input, form, field);
    line.textContent = msg;
  }
}

// User sửa ô nào thì xóa lỗi ô đó
function onFormInputMaybeClearError(e) {
  var el = e.target;
  if (!el || !el.id) {
    return;
  }
  var info = inputIdToField[el.id];
  if (!info) {
    return;
  }
  var line = document.getElementById(errorLineId(info.form, info.field));
  if (line) {
    line.textContent = "";
  }
  el.style.borderColor = "";
  el.style.borderWidth = "";
  el.style.borderStyle = "";
}

function closeValidationModal() {
  document.getElementById("validationModal").style.display = "none";
}

// ============ CRUD OPERATIONS ============
function saveMovies() {
  localStorage.setItem(KEY, JSON.stringify(movies));
  updateFilterCounts();
}

function updateFilterCounts() {
  const all = movies.length;
  const showing = movies.filter((m) => m.status === "Đang chiếu").length;
  const coming = movies.filter((m) => m.status === "Sắp chiếu").length;
  const ended = movies.filter((m) => m.status === "Đã chiếu").length;

  document.getElementById("countAll").textContent = all;
  document.getElementById("countShowing").textContent = showing;
  document.getElementById("countComing").textContent = coming;
  document.getElementById("countEnded").textContent = ended;
}

function getFilteredMovies() {
  let filtered = movies;
  if (currentFilter !== "all") {
    filtered = filtered.filter((m) => m.status === currentFilter);
  }
  if (currentSearch) {
    filtered = filtered.filter((m) =>
      m.name.toLowerCase().includes(currentSearch.toLowerCase()),
    );
  }
  return filtered;
}

function renderTable() {
  const filtered = getFilteredMovies();
  const container = document.getElementById("tableContainer");

  if (filtered.length === 0) {
    container.innerHTML =
      '<div style=" display: flex; flex-direction: column; align-items: center; justify-content: center;text-align: center; padding: 40px; color: #999;"><i class="fas fa-inbox" style="font-size: 48px; margin-bottom: 15px; display: block;"></i>Không tìm thấy phim nào</div>';
    document.getElementById("itemStart").textContent = "0";
    document.getElementById("itemEnd").textContent = "0";
    document.getElementById("totalItems").textContent = "0";
    renderPagination(filtered);
    return;
  }

  let html = `
    <div class="table-head">
      <span>ẢNH BÌA</span>
      <span>TÊN PHIM</span>
      <span>THỂ LOẠI</span>
      <span>THỜI LƯỢNG</span>
      <span>NGÀY KHỞI CHIẾU</span>
      <span>TRẠNG THÁI</span>
      <span>THAO TÁC</span>
    </div>
  `;

  let start = (currentPage - 1) * perPage;
  let data = filtered.slice(start, start + perPage);

  data.forEach((m) => {
    const genreTags = (m.genre || "")
      .split(",")
      .map((g) => `<div class="tag">${g.trim()}</div>`)
      .join("");

    html += `
      <div class="table-row">
        <img src="${m.poster}" alt="${m.name}" onerror="this.src='https://via.placeholder.com/60x75?text=${m.name.substring(0, 3)}'">
        <div class="movie-info">
          <div class="movie-title">${m.name}</div>
          <div class="movie-subtitle">${m.desc.substring(0, 50)}...</div>
        </div>
        <div class="genre-tags">${genreTags}</div>
        <div class="movie-durations">${m.duration} phút</div>
        <div class="release-date">${formatDate(m.releaseDate)}</div>
        <div class="status ${getStatusClass(m.status)}">${m.status}</div>
        <div class="actions-icon">
          <button onclick="openEditModal(${m.id})" title="Sửa"><i class="fa-solid fa-pen"></i></button>
          <button onclick="showDeleteModal(${m.id})" title="Xóa"><i class="fa-regular fa-circle-xmark"></i></button>
        </div>
      </div>
    `;
  });

  container.innerHTML = html;

  document.getElementById("itemStart").textContent = start + 1;
  document.getElementById("itemEnd").textContent = Math.min(
    start + perPage,
    filtered.length,
  );
  document.getElementById("totalItems").textContent = filtered.length;

  renderPagination(filtered);
}

function renderPagination(filtered) {
  const total = Math.ceil(filtered.length / perPage);
  const controls = document.getElementById("paginationControls");
  controls.innerHTML = "";

  if (total <= 1) return;

  const prev = document.createElement("button");
  prev.className = "pagination-btn pagination-prev";
  prev.innerHTML = '<i class="fas fa-chevron-left"></i>';
  prev.disabled = currentPage === 1;
  prev.onclick = function () {
    if (currentPage > 1) {
      currentPage--;
      renderTable();
      window.scrollTo(0, 0);
    }
  };
  controls.appendChild(prev);

  if (currentPage > 3) {
    const first = document.createElement("button");
    first.className = "pagination-btn";
    first.textContent = "1";
    first.onclick = function () {
      currentPage = 1;
      renderTable();
      window.scrollTo(0, 0);
    };
    controls.appendChild(first);

    if (currentPage > 4) {
      const dots = document.createElement("span");
      dots.className = "dots";
      dots.textContent = "...";
      controls.appendChild(dots);
    }
  }

  const start = Math.max(1, currentPage - 1);
  const end = Math.min(total, currentPage + 1);

  for (let i = start; i <= end; i++) {
    const btn = document.createElement("button");
    btn.className = "pagination-btn";
    if (i === currentPage) btn.classList.add("active");
    btn.textContent = i;
    btn.onclick = function () {
      currentPage = i;
      renderTable();
      window.scrollTo(0, 0);
    };
    controls.appendChild(btn);
  }

  if (currentPage < total - 2) {
    if (currentPage < total - 3) {
      const dots = document.createElement("span");
      dots.className = "dots";
      dots.textContent = "...";
      controls.appendChild(dots);
    }

    const last = document.createElement("button");
    last.className = "pagination-btn";
    last.textContent = total;
    last.onclick = function () {
      currentPage = total;
      renderTable();
      window.scrollTo(0, 0);
    };
    controls.appendChild(last);
  }

  const next = document.createElement("button");
  next.className = "pagination-btn pagination-next";
  next.innerHTML = '<i class="fas fa-chevron-right"></i>';
  next.disabled = currentPage === total;
  next.onclick = function () {
    if (currentPage < total) {
      currentPage++;
      renderTable();
      window.scrollTo(0, 0);
    }
  };
  controls.appendChild(next);
}

function formatDate(dateStr) {
  const [year, month, day] = dateStr.split("-");
  return `${day}/${month}/${year}`;
}

function getStatusClass(status) {
  if (status === "Đang chiếu") return "showing";
  if (status === "Sắp chiếu") return "coming";
  if (status === "Đã chiếu") return "ended";
  return "";
}

function searchMovies(query) {
  currentSearch = query;
  currentPage = 1;
  renderTable();
}

function filterMovies(status, btn) {
  currentFilter = status;
  currentPage = 1;
  renderTable();

  document.querySelectorAll(".filter button").forEach((b) => {
    b.classList.remove("active");
  });
  btn.classList.add("active");
}

// ============ ADD MOVIE ============
function openAddModal() {
  clearAddForm();
  document.getElementById("addModal").style.display = "flex";
}

function closeAddModal() {
  document.getElementById("addModal").style.display = "none";
  clearAddForm();
}

function clearAddForm() {
  clearAddFormErrors();
  document.getElementById("addName").value = "";
  document.getElementById("addGenre").value = "";
  document.getElementById("addDuration").value = "";
  document.getElementById("addDate").value = "";
  document.getElementById("addStatus").value = "";
  document.getElementById("addPrice").value = "";
  document.getElementById("addPoster").value = "";
  document.getElementById("addDesc").value = "";
}

function addMovie() {
  const formData = {
    name: document.getElementById("addName").value.trim(),
    genre: document.getElementById("addGenre").value.trim(),
    duration: document.getElementById("addDuration").value,
    releaseDate: document.getElementById("addDate").value,
    status: document.getElementById("addStatus").value,
    price: document.getElementById("addPrice").value,
    poster: document.getElementById("addPoster").value.trim(),
    desc: document.getElementById("addDesc").value.trim(),
  };

  const fieldErrors = validateMovie(formData);
  if (Object.keys(fieldErrors).length > 0) {
    showFormErrors("add", fieldErrors);
    return;
  }

  const movie = {
    id: Date.now(),
    ...formData,
    duration: parseInt(formData.duration, 10),
    price: parsePriceNumber(formData.price),
  };

  movies.unshift(movie);
  saveMovies();
  closeAddModal();
  currentPage = 1;
  currentFilter = "all";
  currentSearch = "";
  renderTable();
  showAlert("Thêm phim thành công!", "success");
}

// ============ EDIT MOVIE ============
function openEditModal(id) {
  const movie = movies.find((m) => m.id === id);
  if (!movie) return;

  clearEditFormErrors();
  editingId = id;
  document.getElementById("editName").value = movie.name;
  document.getElementById("editGenre").value = movie.genre;
  document.getElementById("editDuration").value = movie.duration;
  document.getElementById("editDate").value = movie.releaseDate;
  document.getElementById("editStatus").value = movie.status;
  document.getElementById("editPrice").value = movie.price;
  document.getElementById("editPoster").value = movie.poster;
  document.getElementById("editDesc").value = movie.desc;

  document.getElementById("editModal").style.display = "flex";
}

function closeEditModal() {
  document.getElementById("editModal").style.display = "none";
  editingId = null;
}

function updateMovie() {
  const movie = movies.find((m) => m.id === editingId);
  if (!movie) return;

  const formData = {
    name: document.getElementById("editName").value.trim(),
    genre: document.getElementById("editGenre").value.trim(),
    duration: document.getElementById("editDuration").value,
    releaseDate: document.getElementById("editDate").value,
    status: document.getElementById("editStatus").value,
    price: document.getElementById("editPrice").value,
    poster: document.getElementById("editPoster").value.trim(),
    desc: document.getElementById("editDesc").value.trim(),
  };

  const fieldErrors = validateMovie(formData);
  if (Object.keys(fieldErrors).length > 0) {
    showFormErrors("edit", fieldErrors);
    return;
  }

  movie.name = formData.name;
  movie.genre = formData.genre;
  movie.duration = parseInt(formData.duration, 10);
  movie.releaseDate = formData.releaseDate;
  movie.status = formData.status;
  movie.price = parsePriceNumber(formData.price);
  movie.poster = formData.poster;
  movie.desc = formData.desc;

  saveMovies();
  closeEditModal();
  renderTable();
  showAlert("Cập nhật phim thành công!", "success");
}

// ============ DELETE MOVIE ============
function showDeleteModal(id) {
  const movie = movies.find((m) => m.id === id);
  if (!movie) return;

  deleteMovieId = id;
  document.getElementById("deleteMovieName").textContent = movie.name;
  document.getElementById("deleteModal").style.display = "flex";
}

function closeDeleteModal() {
  document.getElementById("deleteModal").style.display = "none";
  deleteMovieId = null;
}

function confirmDeleteMovie() {
  if (deleteMovieId === null) return;

  movies = movies.filter((m) => m.id !== deleteMovieId);
  saveMovies();
  closeDeleteModal();
  renderTable();
  showAlert("Xóa phim thành công!", "success");
  deleteMovieId = null;
}

// ============ UI FUNCTIONS ============
function switchTab(index) {
  document.querySelectorAll(".tab").forEach((tab, i) => {
    tab.classList.toggle("tab-select", i === index);
  });

  document.getElementById("movieTab").style.display =
    index === 0 ? "block" : "none";
  document.getElementById("ticketTab").style.display =
    index === 1 ? "block" : "none";

  if (index === 1) {
    ticketPage = 1;
    ticketSearchText = "";
    var inp = document.getElementById("ticketSearchInput");
    if (inp) inp.value = "";
    updateTicketStats();
    renderTicketTable();
  }
}
function showLogoutModal() {
  document.getElementById("logoutModal").style.display = "flex";
}

function hideLogoutModal() {
  document.getElementById("logoutModal").style.display = "none";
}

function logout() {
  showAlert("Đăng xuất thành công!", "success");
  setTimeout(function () {
    window.location.href = "login.html";
  }, 1500);
}

function showAlert(message, type = "success") {
  const container = document.getElementById("toast-container");

  let icon = "";

  if (type === "success") {
    icon = '<i class="fa-regular fa-circle-check"></i>';
  } else if (type === "error") {
    icon = '<i class="fa-solid fa-xmark"></i>';
  } else if (type === "warning") {
    icon = '<i class="fa-solid fa-triangle-exclamation"></i>';
  }

  const toast = document.createElement("div");
  toast.className = `toast ${type}`;
  toast.innerHTML = `
    <div style="display:flex; align-items:center; gap:10px;">
      ${icon}
      <span>${message}</span>
    </div>
  `;

  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = "0";
    toast.style.transform = "translateY(-20px)";
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}

// ============ QUẢN LÝ VÉ (bảng + thêm/sửa/hủy) ============

function formatMoneyTicket(n) {
  return n.toLocaleString("vi-VN") + "₫";
}

function paymentMethodLabel(code) {
  if (code === 0) return "Tiền mặt";
  if (code === 1) return "Chuyển khoản";
  if (code === 2) return "Thẻ ngân hàng";
  if (code === 3) return "Ví điện tử";
  return "Khác";
}

function moviesDangChieu() {
  return movies.filter(function (m) {
    return m.status === "Đang chiếu";
  });
}

// Tạo suất chiếu giả lập: 14 ngày tới, mỗi ngày 3 giờ (chỉ lấy suất chưa qua)
function buildShowOptionsForMovie(movieId) {
  var movie = movies.find(function (m) {
    return m.id === movieId;
  });
  if (!movie) return [];

  var gio = ["10:00", "14:00", "19:30"];
  var ketQua = [];
  var homNay = new Date();
  for (var d = 0; d < 14; d++) {
    var ngay = new Date(homNay);
    ngay.setDate(ngay.getDate() + d);
    var y = ngay.getFullYear();
    var mo = String(ngay.getMonth() + 1).padStart(2, "0");
    var day = String(ngay.getDate()).padStart(2, "0");
    var strDate = y + "-" + mo + "-" + day;
    for (var g = 0; g < gio.length; g++) {
      var t = gio[g];
      var dt = new Date(strDate + "T" + t + ":00");
      if (dt.getTime() >= homNay.getTime() - 60000) {
        ketQua.push({ showDate: strDate, showTime: t });
      }
    }
  }
  return ketQua;
}

function isShowInFuture(showDate, showTime) {
  var d = new Date(showDate + "T" + showTime + ":00");
  return d.getTime() >= Date.now() - 60000;
}

function parseSeatString(str) {
  if (!str || !str.trim()) return [];
  var parts = str.split(",");
  var out = [];
  for (var i = 0; i < parts.length; i++) {
    var s = parts[i].trim().toUpperCase();
    if (s) out.push(s);
  }
  return out;
}

function seatsLookOk(arr) {
  for (var i = 0; i < arr.length; i++) {
    if (!/^[A-Z][0-9]{1,2}$/.test(arr[i])) return false;
  }
  return arr.length > 0;
}

function seatTakenByOther(
  movieId,
  showDate,
  showTime,
  seatList,
  skipId,
) {
  for (var i = 0; i < tickets.length; i++) {
    var t = tickets[i];
    if (t.cancelled) continue;
    if (skipId != null && t.id === skipId) continue;
    if (t.movieId !== movieId) continue;
    if (t.showDate !== showDate || t.showTime !== showTime) continue;
    for (var a = 0; a < seatList.length; a++) {
      if (t.seats.indexOf(seatList[a]) !== -1) return true;
    }
  }
  return false;
}

function fillCustomerSelect() {
  var sel = document.getElementById("ticketAddCustomer");
  if (!sel) return;
  sel.innerHTML = '<option value="">-- Chọn khách --</option>';
  var users = JSON.parse(localStorage.getItem("users")) || [];
  for (var i = 0; i < users.length; i++) {
    var u = users[i];
    var phone = u.phone || u.email || "000";
    var val = u.fullName + "|" + phone;
    var opt = document.createElement("option");
    opt.value = val;
    opt.textContent = u.fullName + " — " + phone;
    sel.appendChild(opt);
  }
}

function fillTicketMovieSelects() {
  var list = moviesDangChieu();
  var selAdd = document.getElementById("ticketAddMovie");
  if (selAdd) {
    selAdd.innerHTML = '<option value="">-- Phim đang chiếu --</option>';
    for (var i = 0; i < list.length; i++) {
      var o = document.createElement("option");
      o.value = list[i].id;
      o.textContent = list[i].name;
      selAdd.appendChild(o);
    }
  }
}

function fillShowSelect(sel, movieId, keepValue) {
  if (!sel) return;
  sel.innerHTML = '<option value="">-- Chọn suất --</option>';
  if (!movieId) return;
  var opts = buildShowOptionsForMovie(Number(movieId));
  for (var i = 0; i < opts.length; i++) {
    var o = document.createElement("option");
    var val = opts[i].showDate + "|" + opts[i].showTime;
    o.value = val;
    o.textContent =
      formatDate(opts[i].showDate) + " — " + opts[i].showTime;
    sel.appendChild(o);
  }
  if (keepValue) {
    sel.value = keepValue;
  }
}

function onTicketAddMovieChange() {
  var mid = document.getElementById("ticketAddMovie").value;
  fillShowSelect(document.getElementById("ticketAddShow"), mid, "");
  updateTicketAddTotal();
}

function getTicketAddMoviePrice() {
  var mid = document.getElementById("ticketAddMovie").value;
  if (!mid) return 0;
  var m = movies.find(function (x) {
    return String(x.id) === String(mid);
  });
  return m ? m.price : 0;
}

function updateTicketAddTotal() {
  var gia = getTicketAddMoviePrice();
  var seats = parseSeatString(
    document.getElementById("ticketAddSeats").value,
  );
  var n = seats.length;
  var total = n * gia;
  document.getElementById("ticketAddTotalPreview").textContent =
    total.toLocaleString("vi-VN") + " đ";
  document.getElementById("ticketAddSeatBreakdown").textContent =
    n + " vé x " + gia.toLocaleString("vi-VN") + " đ";
}

function updateTicketStats() {
  var homNay = new Date();
  var y = homNay.getFullYear();
  var m = String(homNay.getMonth() + 1).padStart(2, "0");
  var d = String(homNay.getDate()).padStart(2, "0");
  var todayStr = y + "-" + m + "-" + d;

  var countToday = 0;
  var revenue = 0;
  var pending = 0;

  for (var i = 0; i < tickets.length; i++) {
    var t = tickets[i];
    var created = (t.createdAt || "").slice(0, 10);
    if (!t.cancelled && created === todayStr) {
      countToday++;
    }
    if (
      !t.cancelled &&
      t.paymentStatus &&
      created === todayStr
    ) {
      revenue += t.totalAmount;
    }
    if (!t.cancelled && !t.paymentStatus) {
      pending++;
    }
  }

  document.getElementById("statTicketsToday").textContent = countToday;
  document.getElementById("statRevenueToday").textContent =
    (revenue / 1000000).toFixed(1) + "tr₫";
  document.getElementById("statPendingTickets").textContent = pending;
}

function getFilteredTickets() {
  var q = ticketSearchText.toLowerCase().trim().replace(/^#/, "");
  var arr = tickets.slice();
  if (!q) return arr;
  return arr.filter(function (t) {
    var code = (t.ticketCode || "").toLowerCase();
    var name = (t.customerName || "").toLowerCase();
    var phone = (t.customerPhone || "").toLowerCase();
    return (
      code.indexOf(q) !== -1 ||
      name.indexOf(q) !== -1 ||
      phone.indexOf(q) !== -1
    );
  });
}

function renderTicketTable() {
  var filtered = getFilteredTickets();
  var box = document.getElementById("ticketTableContainer");
  if (!box) return;

  if (filtered.length === 0) {
    box.innerHTML =
      '<div style="text-align:center;padding:40px;color:#999;">Chưa có vé nào</div>';
    document.getElementById("ticketItemStart").textContent = "0";
    document.getElementById("ticketItemEnd").textContent = "0";
    document.getElementById("ticketTotalItems").textContent = "0";
    document.getElementById("ticketPaginationControls").innerHTML = "";
    return;
  }

  var start = (ticketPage - 1) * ticketPerPage;
  var slice = filtered.slice(start, start + ticketPerPage);

  var html = "";
  html += '<div class="ticket-table-head">';
  html += "<span>Mã vé</span><span>Khách hàng</span><span>Phim</span>";
  html += "<span>Suất chiếu</span><span>Ghế</span><span>Tổng tiền</span>";
  html += "<span>Trạng thái</span><span style='text-align:center'>Thao tác</span>";
  html += "</div>";

  for (var i = 0; i < slice.length; i++) {
    var t = slice[i];
    var pillClass = "ticket-pill-pending";
    if (t.cancelled) pillClass = "ticket-pill-cancel";
    else if (t.paymentStatus) pillClass = "ticket-pill-paid";

    var seatsHtml = "";
    for (var s = 0; s < t.seats.length; s++) {
      seatsHtml +=
        '<span class="ticket-seat-tag">' + t.seats[s] + "</span>";
    }

    html += '<div class="ticket-table-row">';
    html += '<span class="ticket-code">#' + t.ticketCode + "</span>";
    html += "<span><div class=\"ticket-cust-name\">" + t.customerName + '</div>';
    html +=
      '<div class="ticket-cust-phone">' + t.customerPhone + "</div></span>";
    html += '<span class="ticket-movie-title">' + t.movieTitle + "</span>";
    html += "<span><div class=\"ticket-show-main\">" + t.showTime + "</div>";
    html +=
      '<div class="ticket-show-sub">' +
      formatDate(t.showDate) +
      "</div></span>";
    html += '<span class="ticket-seat-tags">' + seatsHtml + "</span>";
    html +=
      '<span class="ticket-money">' +
      formatMoneyTicket(t.totalAmount) +
      "</span>";
    html +=
      '<span><span class="ticket-pill ' +
      pillClass +
      '">' +
      t.statusDisplay +
      "</span></span>";
    html += '<span class="ticket-actions-cell">';
    html +=
      '<button type="button" onclick="openEditTicketModal(' +
      t.id +
      ')" title="Sửa"><i class="fa-solid fa-pen"></i></button>';
    html +=
      '<button type="button" onclick="openCancelTicketModal(' +
      t.id +
      ')" title="Hủy vé"><i class="fa-regular fa-circle-xmark"></i></button>';
    html += "</span></div>";
  }

  box.innerHTML = html;

  document.getElementById("ticketItemStart").textContent =
    filtered.length === 0 ? 0 : start + 1;
  document.getElementById("ticketItemEnd").textContent = Math.min(
    start + ticketPerPage,
    filtered.length,
  );
  document.getElementById("ticketTotalItems").textContent = filtered.length;

  renderTicketPagination(filtered.length);
}

function renderTicketPagination(totalItems) {
  var total = Math.ceil(totalItems / ticketPerPage);
  var controls = document.getElementById("ticketPaginationControls");
  controls.innerHTML = "";
  if (total <= 1) return;

  var prev = document.createElement("button");
  prev.className = "pagination-btn pagination-prev";
  prev.innerHTML = '<i class="fas fa-chevron-left"></i>';
  prev.disabled = ticketPage === 1;
  prev.onclick = function () {
    if (ticketPage > 1) {
      ticketPage--;
      renderTicketTable();
    }
  };
  controls.appendChild(prev);

  for (var p = 1; p <= total; p++) {
    var btn = document.createElement("button");
    btn.className = "pagination-btn";
    if (p === ticketPage) btn.classList.add("active");
    btn.textContent = p;
    (function (pageNum) {
      btn.onclick = function () {
        ticketPage = pageNum;
        renderTicketTable();
      };
    })(p);
    controls.appendChild(btn);
  }

  var next = document.createElement("button");
  next.className = "pagination-btn pagination-next";
  next.innerHTML = '<i class="fas fa-chevron-right"></i>';
  next.disabled = ticketPage === total;
  next.onclick = function () {
    if (ticketPage < total) {
      ticketPage++;
      renderTicketTable();
    }
  };
  controls.appendChild(next);
}

function searchTickets(value) {
  ticketSearchText = value;
  ticketPage = 1;
  renderTicketTable();
}

function openAddTicketModal() {
  fillCustomerSelect();
  fillTicketMovieSelects();
  document.getElementById("ticketAddShow").innerHTML =
    '<option value="">-- Chọn suất --</option>';
  document.getElementById("ticketAddSeats").value = "";
  document.getElementById("ticketAddPayMethod").value = "0";
  document.getElementById("ticketAddPayStatus").value = "1";
  updateTicketAddTotal();
  document.getElementById("addTicketModal").style.display = "flex";
}

function closeAddTicketModal() {
  document.getElementById("addTicketModal").style.display = "none";
}

function saveNewTicket() {
  var custVal = document.getElementById("ticketAddCustomer").value;
  var movieId = document.getElementById("ticketAddMovie").value;
  var showVal = document.getElementById("ticketAddShow").value;
  var seatsStr = document.getElementById("ticketAddSeats").value;
  var payMethod = document.getElementById("ticketAddPayMethod").value;

  if (!custVal) {
    showAlert("Chọn khách hàng", "warning");
    return;
  }
  if (!movieId) {
    showAlert("Chọn phim đang chiếu", "warning");
    return;
  }
  if (!showVal) {
    showAlert("Chọn suất chiếu", "warning");
    return;
  }

  var parts = showVal.split("|");
  var showDate = parts[0];
  var showTime = parts[1];
  if (!isShowInFuture(showDate, showTime)) {
    showAlert("Suất chiếu không hợp lệ (đã qua)", "warning");
    return;
  }

  var seatArr = parseSeatString(seatsStr);
  if (!seatsLookOk(seatArr)) {
    showAlert("Ghế không hợp lệ (vd: F12, F13)", "warning");
    return;
  }

  if (seatTakenByOther(Number(movieId), showDate, showTime, seatArr, null)) {
    showAlert("Ghế đã có người đặt suất này", "warning");
    return;
  }

  var movie = movies.find(function (m) {
    return String(m.id) === String(movieId);
  });
  if (!movie || movie.status !== "Đang chiếu") {
    showAlert("Phim không còn đang chiếu", "warning");
    return;
  }

  var custParts = custVal.split("|");
  var cName = custParts[0];
  var cPhone = custParts[1] || "";

  var giaMotGhe = movie.price;
  var tong = seatArr.length * giaMotGhe;

  var maxId = 1000;
  for (var i = 0; i < tickets.length; i++) {
    if (tickets[i].id > maxId) maxId = tickets[i].id;
  }
  var newId = maxId + 1;

  var paid =
    document.getElementById("ticketAddPayStatus").value === "1";

  var newT = {
    id: newId,
    ticketCode: "VE-" + newId,
    customerName: cName,
    customerPhone: cPhone,
    movieId: movie.id,
    movieTitle: movie.name,
    showDate: showDate,
    showTime: showTime,
    seats: seatArr,
    seatCount: seatArr.length,
    pricePerSeat: giaMotGhe,
    totalAmount: tong,
    paymentMethod: parseInt(payMethod, 10),
    paymentStatus: paid,
    createdAt: new Date().toISOString(),
    note: "",
    statusDisplay: paid ? "Đã Thanh Toán" : "Chờ xử lý",
    cancelled: false,
  };

  tickets.push(newT);
  saveTickets();
  updateTicketStats();
  closeAddTicketModal();
  renderTicketTable();
  showAlert("Đặt vé thành công!", "success");
}

function openEditTicketModal(id) {
  var t = tickets.find(function (x) {
    return x.id === id;
  });
  if (!t) return;

  editingTicketId = id;
  document.getElementById("ticketEditId").value = id;
  document.getElementById("editTicketCodeTitle").textContent =
    "(#" + t.ticketCode + ")";
  document.getElementById("ticketEditCustomer").value =
    t.customerName + " — " + t.customerPhone;

  var selM = document.getElementById("ticketEditMovie");
  selM.innerHTML = "";
  var dang = moviesDangChieu();
  for (var i = 0; i < dang.length; i++) {
    var o = document.createElement("option");
    o.value = dang[i].id;
    o.textContent = dang[i].name;
    selM.appendChild(o);
  }
  var curM = movies.find(function (m) {
    return m.id === t.movieId;
  });
  if (curM) {
    var coTrongDanhSach = false;
    for (var j = 0; j < dang.length; j++) {
      if (dang[j].id === curM.id) coTrongDanhSach = true;
    }
    if (!coTrongDanhSach) {
      var o2 = document.createElement("option");
      o2.value = curM.id;
      o2.textContent = curM.name;
      selM.appendChild(o2);
    }
  }
  selM.value = t.movieId;

  var keepShow = t.showDate + "|" + t.showTime;
  fillShowSelect(document.getElementById("ticketEditShow"), t.movieId, "");
  var selS = document.getElementById("ticketEditShow");
  selS.value = keepShow;
  if (selS.value !== keepShow) {
    var o3 = document.createElement("option");
    o3.value = keepShow;
    o3.textContent = formatDate(t.showDate) + " — " + t.showTime;
    selS.appendChild(o3);
    selS.value = keepShow;
  }

  document.getElementById("ticketEditSeats").value = t.seats.join(", ");
  document.getElementById("ticketEditPayStatus").value = t.paymentStatus
    ? "1"
    : "0";
  document.getElementById("ticketEditNote").value = t.note || "";

  var seatInp = document.getElementById("ticketEditSeats");
  var paySel = document.getElementById("ticketEditPayStatus");
  if (t.cancelled) {
    selM.disabled = true;
    selS.disabled = true;
    seatInp.readOnly = true;
    paySel.disabled = true;
  } else {
    var lock = t.paymentStatus === true;
    selM.disabled = lock;
    selS.disabled = lock;
    seatInp.readOnly = false;
    paySel.disabled = false;
  }

  updateTicketEditTotal();
  document.getElementById("editTicketModal").style.display = "flex";
}

function closeEditTicketModal() {
  document.getElementById("editTicketModal").style.display = "none";
  editingTicketId = null;
  document.getElementById("ticketEditMovie").disabled = false;
  document.getElementById("ticketEditShow").disabled = false;
  document.getElementById("ticketEditSeats").readOnly = false;
  document.getElementById("ticketEditPayStatus").disabled = false;
}

function onTicketEditMovieChange() {
  var mid = document.getElementById("ticketEditMovie").value;
  fillShowSelect(document.getElementById("ticketEditShow"), mid, "");
  updateTicketEditTotal();
}

function onTicketEditPayStatusChange() {
  updateTicketEditTotal();
}

function updateTicketEditTotal() {
  var id = Number(document.getElementById("ticketEditId").value);
  var t = tickets.find(function (x) {
    return x.id === id;
  });
  if (!t) return;

  var mid = document.getElementById("ticketEditMovie").value;
  var movie = movies.find(function (m) {
    return String(m.id) === String(mid);
  });
  var gia = movie ? movie.price : t.pricePerSeat;
  var seats = parseSeatString(
    document.getElementById("ticketEditSeats").value,
  );
  document.getElementById("ticketEditSeatCount").textContent = seats.length;
  var tong = seats.length * gia;
  document.getElementById("ticketEditTotalPreview").textContent =
    tong.toLocaleString("vi-VN") + "đ";
}

function saveEditTicket() {
  var id = Number(document.getElementById("ticketEditId").value);
  var t = tickets.find(function (x) {
    return x.id === id;
  });
  if (!t) return;

  if (t.cancelled) {
    t.note = document.getElementById("ticketEditNote").value.trim();
    saveTickets();
    updateTicketStats();
    closeEditTicketModal();
    renderTicketTable();
    showAlert("Đã lưu ghi chú (vé đã hủy chỉ sửa được ghi chú)", "success");
    return;
  }

  var movieId = Number(document.getElementById("ticketEditMovie").value);
  var showVal = document.getElementById("ticketEditShow").value;
  var seatsStr = document.getElementById("ticketEditSeats").value;
  var note = document.getElementById("ticketEditNote").value.trim();
  var paid =
    document.getElementById("ticketEditPayStatus").value === "1";

  if (!showVal) {
    showAlert("Chọn suất chiếu", "warning");
    return;
  }
  var sp = showVal.split("|");
  var showDate = sp[0];
  var showTime = sp[1];

  if (!t.paymentStatus && !isShowInFuture(showDate, showTime)) {
    showAlert("Suất chiếu không hợp lệ (đã qua)", "warning");
    return;
  }

  var seatArr = parseSeatString(seatsStr);
  if (!seatsLookOk(seatArr)) {
    showAlert("Ghế không hợp lệ", "warning");
    return;
  }

  if (
    seatTakenByOther(movieId, showDate, showTime, seatArr, id)
  ) {
    showAlert("Ghế đã có người đặt", "warning");
    return;
  }

  var movie = movies.find(function (m) {
    return m.id === movieId;
  });
  if (!movie) {
    showAlert("Không tìm thấy phim", "warning");
    return;
  }

  t.movieId = movie.id;
  t.movieTitle = movie.name;
  t.showDate = showDate;
  t.showTime = showTime;
  t.seats = seatArr;
  t.seatCount = seatArr.length;
  t.pricePerSeat = movie.price;
  t.totalAmount = seatArr.length * movie.price;
  t.paymentStatus = paid;
  t.note = note;
  if (t.cancelled) {
    t.statusDisplay = "Đã hủy";
  } else if (paid) {
    t.statusDisplay = "Đã Thanh Toán";
  } else {
    t.statusDisplay = "Chờ xử lý";
  }

  saveTickets();
  updateTicketStats();
  closeEditTicketModal();
  renderTicketTable();
  showAlert("Cập nhật vé xong!", "success");
}

function openCancelTicketModal(id) {
  var t = tickets.find(function (x) {
    return x.id === id;
  });
  if (!t) return;
  if (t.cancelled) {
    showAlert("Vé này đã hủy rồi.", "warning");
    return;
  }
  cancelTicketTargetId = id;
  document.getElementById("cancelTicketCodeText").textContent = t.ticketCode;
  document.getElementById("cancelTicketModal").style.display = "flex";
}

function closeCancelTicketModal() {
  document.getElementById("cancelTicketModal").style.display = "none";
  cancelTicketTargetId = null;
}

function confirmCancelTicket() {
  if (cancelTicketTargetId == null) return;
  var t = tickets.find(function (x) {
    return x.id === cancelTicketTargetId;
  });
  if (!t) return;
  t.cancelled = true;
  t.statusDisplay = "Đã hủy";
  saveTickets();
  updateTicketStats();
  closeCancelTicketModal();
  renderTicketTable();
  showAlert("Đã hủy vé", "success");
}

// ============ EVENT LISTENERS ============
document.getElementById("addModal").addEventListener("click", function (e) {
  if (e.target === document.getElementById("addModal")) closeAddModal();
});

document.getElementById("editModal").addEventListener("click", function (e) {
  if (e.target === document.getElementById("editModal")) closeEditModal();
});

document.getElementById("deleteModal").addEventListener("click", function (e) {
  if (e.target === document.getElementById("deleteModal")) closeDeleteModal();
});

document.getElementById("logoutModal").addEventListener("click", function (e) {
  if (e.target === document.getElementById("logoutModal")) hideLogoutModal();
});

document
  .getElementById("validationModal")
  .addEventListener("click", function (e) {
    if (e.target === document.getElementById("validationModal"))
      closeValidationModal();
  });

document
  .getElementById("addTicketModal")
  .addEventListener("click", function (e) {
    if (e.target === document.getElementById("addTicketModal"))
      closeAddTicketModal();
  });
document
  .getElementById("editTicketModal")
  .addEventListener("click", function (e) {
    if (e.target === document.getElementById("editTicketModal"))
      closeEditTicketModal();
  });
document
  .getElementById("cancelTicketModal")
  .addEventListener("click", function (e) {
    if (e.target === document.getElementById("cancelTicketModal"))
      closeCancelTicketModal();
  });

// ============ INITIALIZE ============
document.addEventListener("DOMContentLoaded", () => {
  updateFilterCounts();
  renderTable();

  const addModal = document.getElementById("addModal");
  const editModal = document.getElementById("editModal");
  ["input", "change"].forEach((evt) => {
    addModal.addEventListener(evt, onFormInputMaybeClearError);
    editModal.addEventListener(evt, onFormInputMaybeClearError);
  });

  var timVe = document.getElementById("ticketSearchInput");
  if (timVe) {
    timVe.addEventListener("input", function () {
      searchTickets(this.value);
    });
  }
});
