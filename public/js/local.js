let selectedCity = "Hồ Chí Minh";

function selectCity(city) {
  selectedCity = city;
  document.getElementById("cityDropdownBtn").textContent = city;
}

function search() {
  const keyword = document.getElementById("searchInput").value.trim();
  if (!keyword) {
    return;
  }
  const cityParam = encodeURIComponent(selectedCity);
  const keywordParam = encodeURIComponent(keyword);
  window.location.href = `https://batdongsan.com.vn/nha-dat-ban?keyword=${keywordParam}&city=${cityParam}`;
}

const savedToggle = document.getElementById('savedToggle');
const savedPopup = document.getElementById('saved-popup');
const savedContent = document.getElementById('saved-content');
const savedCount = document.getElementById('saved-count');
const savedFooter = document.getElementById('saved-footer');

savedToggle.addEventListener('click', () => {
  savedPopup.style.display = savedPopup.style.display === 'none' ? 'block' : 'none';
  updateSavedUI();
});

function updateSavedUI() {
  const saved = JSON.parse(localStorage.getItem('savedPosts')) || [];
  if (saved.length === 0) {
    savedContent.innerHTML = `<p class="text-center text-muted my-3"><img src="https://staticfile.batdongsan.com.vn/images/empty-state.svg" width="100"></p>`;
    savedCount.style.display = 'none';
    savedFooter.classList.add('d-none');
  } else {
    savedContent.innerHTML = '<ul class="list-group list-group-flush">' +
      saved.map(p => `<li class="list-group-item">${p.title}</li>`).join('') +
      '</ul>';
    savedCount.textContent = saved.length;
    savedCount.style.display = 'inline-block';
    savedFooter.classList.remove('d-none');
  }
}

window.addEventListener('load', updateSavedUI);

function resetPrice() {
  document.getElementById('minPrice').value = '';
  document.getElementById('maxPrice').value = '';
  document.getElementById('priceAll').checked = true;
}

async function applyPrice() {
  const products = await fetch("http://localhost:3000/products").then(res=>res.json()).then(data=>data);
  const min = parseFloat(document.getElementById('minPrice').value) || 0;
  const max = parseFloat(document.getElementById('maxPrice').value) || Infinity;

  filteredProducts = products.filter(p => {
    const match = p.price.match(/[\d.]+/g);
    if (!match) return false;
    let priceValue = parseFloat(match[0].replace(/\./g, ''));
    if (p.price.includes('tỷ')) priceValue *= 1000;
    return priceValue >= min && priceValue <= max;
  });

  renderProducts(filteredProducts);
}

document.addEventListener("DOMContentLoaded", function () {
  const minPriceInput = document.getElementById("minPrice");

  minPriceInput.addEventListener("input", function () {
    const minValue = 1000000; // 1 triệu
    const currentValue = parseInt(this.value);
    if (!isNaN(currentValue) && currentValue < minValue) {
      this.value = minValue;
    }
  });
});

function resetType() {
  document.getElementById('typeAll').checked = true;
  ['apt', 'private', 'villa', 'street'].forEach(id => {
    document.getElementById(id).checked = false;
  });
}

async function applyType() {
  const products = await fetch("http://localhost:3000/products").then(res=>res.json()).then(data=>data);
  const selectedTypes = [];
  if (document.getElementById('apt').checked) selectedTypes.push('Căn hộ');
  if (document.getElementById('private').checked) selectedTypes.push('Nhà riêng');
  if (document.getElementById('villa').checked) selectedTypes.push('Biệt thự');
  if (document.getElementById('street').checked) selectedTypes.push('Nhà mặt phố');

  if (selectedTypes.length === 0 || document.getElementById('typeAll').checked) {
    filteredProducts = [...products];
  } else {
    filteredProducts = products.filter(p => selectedTypes.some(type => p.title.includes(type)));
  }

  renderProducts(filteredProducts);
}

const productList = document.getElementById('product-list');
async function loadProducts(){
  const products = await fetch("http://localhost:3000/products").then(res=>res.json()).then(data=>data);
  renderProducts(products);
}
loadProducts()

function renderProducts(data) {
  productList.innerHTML = '';
  const saved = JSON.parse(localStorage.getItem('savedPosts')) || [];

  data.forEach(product => {
    const col = document.createElement('div');
    col.className = 'col-md-4 col-lg-3 mb-4';
    const isSaved = saved.some(p => p.title === product.title);

    col.innerHTML = `
  <a href="chitietsp.html" onclick='localStorage.setItem("selectedProduct", JSON.stringify(${JSON.stringify(product)}))' style="text-decoration: none; color: inherit;">
    <div class="product-card h-100">
      <img src="${product.image}" class="product-img" alt="${product.title}">
      <div class="product-info">
        <div>
          <div class="product-title">${product.title}</div>
          <div class="product-price">${product.price}</div>
          <div class="product-details mt-1 small text-muted">
            ${product.area} m² • ${product.rooms} phòng • ${product.type}
          </div>
          <div class="product-amenities mt-1 small">
            ${product.elevator ? '🛗 Thang máy • ' : ''}
            ${product.parking ? '🅿️ Bãi đỗ xe • ' : ''}
            ${product.pool ? '🏊 Hồ bơi • ' : ''}
            ${product.garden ? '🌳 Sân vườn • ' : ''}
          </div>
        </div>
        <div class="product-meta mt-2">${product.location} • ${product.time}</div>
        <button class="btn ${isSaved ? 'btn-danger' : 'btn-outline-danger'} btn-save mt-2" onclick='event.preventDefault(); toggleSave(${JSON.stringify(product)}, this)'>
          <i class="bi bi-star${isSaved ? '-fill' : ''}"></i> ${isSaved ? 'Đã lưu' : 'Lưu'}
        </button>
      </div>
    </div>
  </a>
`;

    productList.appendChild(col);
  });
}

function toggleSave(product, btn) {
  let saved = JSON.parse(localStorage.getItem('savedPosts')) || [];
  const index = saved.findIndex(p => p.title === product.title);

  if (index > -1) {
    saved.splice(index, 1);
  } else {
    saved.push(product);
  }

  localStorage.setItem('savedPosts', JSON.stringify(saved));
  updateSavedUI();

  if (btn) {
    const isSaved = index === -1;
    btn.classList.toggle('btn-danger', isSaved);
    btn.classList.toggle('btn-outline-danger', !isSaved);
    btn.innerHTML = `<i class="bi bi-star${isSaved ? '-fill' : ''}"></i> ${isSaved ? 'Đã lưu' : 'Lưu'}`;
  }
}

async function GetProducts(){
  const products1 = await fetch("http://localhost:3000/products").then(res=>res.json()).then(data=>data)
  return products1
}

/*renderProducts(filteredProducts);*/

async function applyFilters() {
  const products = await fetch("http://localhost:3000/products").then(res=>res.json()).then(data=>data);
  // 1. Lấy dữ liệu từ giao diện
  const areaOption = document.getElementById("areaSelect").value;
  const roomOption = document.getElementById("roomSelect").value;
  const requiredElevator = document.getElementById("lift").checked;
  const requiredParking = document.getElementById("parking").checked;
  const requiredPool = document.getElementById("pool").checked;
  const requiredGarden = document.getElementById("garden").checked;
  const isVerified = document.getElementById("verifiedSwitch").checked;
  const isAgent = document.getElementById("agentSwitch").checked;

  // 2. Xử lý diện tích
  let minArea = 0, maxArea = Infinity;
  switch (areaOption) {
    case "Dưới 30 m²": maxArea = 30; break;
    case "30 - 50 m²": minArea = 30; maxArea = 50; break;
    case "50 - 100 m²": minArea = 50; maxArea = 100; break;
    case "Trên 100 m²": minArea = 100; break;
  }

  // 3. Xử lý số phòng
  let requiredRooms = null;
  switch (roomOption) {
    case "1 phòng": requiredRooms = 1; break;
    case "2 phòng": requiredRooms = 2; break;
    case "3 phòng": requiredRooms = 3; break;
    case "4 phòng trở lên": requiredRooms = 4; break;
  }

  // 4. Áp dụng lọc
  let filteredProducts = products.filter(p => {
    const areaMatch = p.area >= minArea && p.area <= maxArea;
    const roomMatch = requiredRooms === null || (requiredRooms === 4 ? p.rooms >= 4 : p.rooms === requiredRooms);
    const elevatorMatch = !requiredElevator || p.elevator;
    const parkingMatch = !requiredParking || p.parking;
    const poolMatch = !requiredPool || p.pool;
    const gardenMatch = !requiredGarden || p.garden;

    // Nếu bạn thêm verified/agent vào dữ liệu, thêm như sau:
    const verifiedMatch = true;
    const agentMatch = true;

    return (
      areaMatch &&
      roomMatch &&
      elevatorMatch &&
      parkingMatch &&
      poolMatch &&
      gardenMatch &&
      verifiedMatch &&
      agentMatch
    );
  });

  renderProducts(filteredProducts);
}
 window.addEventListener('load', function () {//chỉ dùng khi test
    localStorage.clear();
  });
  