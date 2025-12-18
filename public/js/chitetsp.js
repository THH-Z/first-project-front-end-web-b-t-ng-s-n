const data = JSON.parse(localStorage.getItem('selectedProduct'));
    if (data) {
      document.getElementById('productTitle').textContent = data.title;
      document.getElementById('productImage').src = data.image;
      document.getElementById('productPrice').textContent = data.price;
      document.getElementById('productLocation').textContent = "📍 Khu vực: " + data.location;
      document.getElementById('productTime').textContent = "🕒 Đăng lúc: " + data.time;
      document.getElementById('productArea').textContent = data.area;
      document.getElementById('productRooms').textContent = data.rooms;
      document.getElementById('productType').textContent = data.type;

      const amenities = [
        data.elevator ? "🛗 Thang máy" : "",
        data.parking ? "🅿️ Bãi đỗ xe" : "",
        data.pool ? "🏊 Hồ bơi" : "",
        data.garden ? "🌳 Sân vườn" : ""
      ].filter(Boolean).join(" • ");
      document.getElementById('productAmenities').textContent = amenities || "Không có";

      // Lưu/Xóa tin đã lưu
      const saveBtn = document.getElementById("saveBtn");
      let saved = JSON.parse(localStorage.getItem('savedPosts')) || [];
      const isSaved = saved.some(p => p.title === data.title);

      if (isSaved) {
        saveBtn.classList.remove("btn-outline-danger");
        saveBtn.classList.add("btn-danger");
        saveBtn.innerHTML = '<i class="bi bi-star-fill"></i> Đã lưu';
      }

      saveBtn.addEventListener("click", function () {
        let savedList = JSON.parse(localStorage.getItem('savedPosts')) || [];
        const index = savedList.findIndex(p => p.title === data.title);

        if (index > -1) {
          savedList.splice(index, 1);
          localStorage.setItem('savedPosts', JSON.stringify(savedList));
          saveBtn.classList.remove("btn-danger");
          saveBtn.classList.add("btn-outline-danger");
          saveBtn.innerHTML = '<i class="bi bi-star"></i> Lưu tin';
        } else {
          savedList.push(data);
          localStorage.setItem('savedPosts', JSON.stringify(savedList));
          saveBtn.classList.remove("btn-outline-danger");
          saveBtn.classList.add("btn-danger");
          saveBtn.innerHTML = '<i class="bi bi-star-fill"></i> Đã lưu';
        }
      });
    } else {
      document.body.innerHTML = '<div class="text-center my-5"><p class="text-danger">Không tìm thấy thông tin sản phẩm.</p></div>';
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
    document.getElementById('bookingForm').addEventListener('submit', function (e) {
    e.preventDefault();

    const name = document.getElementById('bookingName').value.trim();
    const phone = document.getElementById('bookingPhone').value.trim();
    const date = document.getElementById('bookingDate').value;
    const time = document.getElementById('bookingTime').value;

    if (!name || !phone || !date || !time) {
      alert('Vui lòng điền đầy đủ thông tin.');
      return;
    }

    // Gửi dữ liệu lên server hoặc xử lý tại client (ví dụ)
    console.log("Đặt lịch:", { name, phone, date, time });

    // Đóng modal
    const modalElement = document.getElementById('bookingModal');
    const modal = bootstrap.Modal.getInstance(modalElement);
    modal.hide();

    // Xác nhận
    alert("Bạn đã đặt lịch thành công!");
    document.getElementById('bookingForm').reset();
  });

    window.addEventListener('load', updateSavedUI);
