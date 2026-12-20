let cards = [
    {name: "Môi trường", image: "img/moitruong.jpg", soTu: 20},
    {name: "Thiên Nhiên", image: "img/thiennhien.jpg", soTu: 20},
    {name: "Sinh Học", image: "img/sinhhoc.jpg", soTu: 20},
    {name: "Máy Tính", image: "img/maytinh.jpg", soTu: 20}
]

let LoadCard = document.getElementById("DanhSoBoTu")
//let btnEditCard = document.getElementById("btn_editProduct")

// console.log(txtDeletePtoduct)
loadcards();

function loadcards(){
    LoadCard.innerHTML = ``
    for(let i = 0; i < cards.length; i++){
        console.log(cards[i].name)
    
        LoadCard.innerHTML += `
                <div class="card card-custom" style="width: 16rem;">
                    <img src="${cards[i].image}" alt="${cards[i].name}" class="card-img-top" style="height: 130px; object-fit: cover; background-color: #8DA432;">
                    <div class="card-body">
                        <h4 class="card-title fw-bold">${cards[i].name}</h4>
                        <p class="card-text">${cards[i].soTu} từ</p>
                        <a href="flashcard.html" class="btn btn-sm btn-custom">Học ngay</a>
                    </div>
                </div>

        `;
    }

   
}

    

// Sự kiến nhấn nút để sửa 
// btnEditCard.addEventListener('click', function editCardById(){
//     let id = document.getElementById("productId").value
//     console.log(id)

//     console.log(products[id-1])
    
//     products[id-1].name = "Product 1"   // Nội dung được sửa
//     console.log(products[id-1])

//     loadProducts()
document.addEventListener("DOMContentLoaded", function () {
    // Lấy phần tử đại diện cho trạng thái chưa đăng nhập trên navbar
    const khuVucChuaDangNhap = document.getElementById("khu-vuc-chua-dang-nhap");
    // Lấy phần tử đại diện cho trạng thái đã đăng nhập trên navbar
    const khuVucDaDangNhap = document.getElementById("khu-vuc-da-dang-nhap");
    // Lấy nút đăng xuất trên navbar (nếu có)
    const btnDangXuat = document.getElementById("btn-dang-xuat-nav");

    // Hàm cập nhật giao diện navbar dựa theo trạng thái đăng nhập trong localStorage
    function capNhatTrangThaiDangNhap() {
        // Kiểm tra xem người dùng đã đăng nhập chưa ("true" là đã đăng nhập)
        const daDangNhap = localStorage.getItem("daDangNhap") === "true";

        // Nếu chưa tìm thấy đủ 2 khối trên trang thì dừng hàm để tránh lỗi
        if (!khuVucChuaDangNhap || !khuVucDaDangNhap) return;

        // Nếu đã đăng nhập
        if (daDangNhap) {
            // Ẩn khối nút Đăng nhập / Đăng ký bằng class d-none của Bootstrap
            khuVucChuaDangNhap.classList.add("d-none");
            // Đảm bảo khối chưa đăng nhập không giữ class d-flex khi đang bị ẩn
            khuVucChuaDangNhap.classList.remove("d-flex");

            // Hiện khối biểu tượng người bằng cách bỏ class d-none
            khuVucDaDangNhap.classList.remove("d-none");
            // Thêm class d-flex để các phần tử bên trong căn thẳng hàng ngang
            khuVucDaDangNhap.classList.add("d-flex");
        } else {
            // Nếu chưa đăng nhập, hiện lại khối nút Đăng nhập / Đăng ký
            khuVucChuaDangNhap.classList.remove("d-none");
            // Căn hàng ngang cho nút Đăng nhập / Đăng ký
            khuVucChuaDangNhap.classList.add("d-flex");

            // Ẩn khối biểu tượng người khi chưa đăng nhập
            khuVucDaDangNhap.classList.add("d-none");
            // Bỏ d-flex để tránh ghi đè display của d-none
            khuVucDaDangNhap.classList.remove("d-flex");
        }
    }

    // Gọi hàm ngay khi trang vừa tải xong để hiển thị đúng trạng thái ban đầu
    capNhatTrangThaiDangNhap();

    // Kiểm tra nếu tồn tại nút đăng xuất thì gắn sự kiện click
    if (btnDangXuat) {
        // Khi người dùng bấm nút Đăng xuất
        btnDangXuat.addEventListener("click", function () {
            // Xóa trạng thái đăng nhập khỏi localStorage
            localStorage.removeItem("daDangNhap");
            // Cập nhật lại navbar để quay về hiển thị nút Đăng nhập / Đăng ký
            capNhatTrangThaiDangNhap();
        });
    }
});




// thêm bộ từ
document.addEventListener("DOMContentLoaded", function () {
    const STORAGE_KEY = "wordworth_bo_tu_nguoi_dung";

    const cardsMacDinh = [
        { name: "Môi trường", image: "img/moitruong.jpg", soTu: 20, tuVung: [] },
        { name: "Thiên Nhiên", image: "img/thiennhien.jpg", soTu: 20, tuVung: [] },
        { name: "Sinh Học", image: "img/sinhhoc.jpg", soTu: 20, tuVung: [] },
        { name: "Máy Tính", image: "img/maytinh.jpg", soTu: 20, tuVung: [] }
    ];

    const LoadCard = document.getElementById("DanhSoBoTu");
    const formTaoBoTu = document.getElementById("form-tao-bo-tu");

    function layBoTuNguoiDung() {
        try {
            const raw = localStorage.getItem(STORAGE_KEY);
            const parsed = raw ? JSON.parse(raw) : [];
            return Array.isArray(parsed) ? parsed : [];
        } catch (e) {
            return [];
        }
    }

    function luuBoTuNguoiDung(danhSach) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(danhSach));
    }

    function tachDanhSachTu(chuoiNhap) {
        return chuoiNhap
            .split(",")
            .map(function (muc) { return muc.trim(); })
            .filter(Boolean)
            .map(function (muc) {
                const phanCach = muc.split(":");
                return {
                    tu: (phanCach[0] || "").trim(),
                    nghia: (phanCach.slice(1).join(":") || "").trim()
                };
            })
            .filter(function (item) { return item.tu.length > 0; });
    }

    function loadcards() {
        if (!LoadCard) return;

        const tatCaCards = [...cardsMacDinh, ...layBoTuNguoiDung()];
        LoadCard.innerHTML = "";

        tatCaCards.forEach(function (card) {
            const col = document.createElement("div");
            col.className = "card card-custom";
            col.style.width = "16rem";

            const img = document.createElement("img");
            img.src = card.image || "img/banner02.jpg";
            img.alt = card.name;
            img.className = "card-img-top";
            img.style.height = "130px";
            img.style.objectFit = "cover";
            img.style.backgroundColor = "#8DA432";
            img.onerror = function () {
                this.src = "img/banner02.jpg";
            };

            const body = document.createElement("div");
            body.className = "card-body";

            const title = document.createElement("h4");
            title.className = "card-title fw-bold";
            title.textContent = card.name;

            const count = document.createElement("p");
            count.className = "card-text";
            count.textContent = (card.soTu || 0) + " từ";

            const link = document.createElement("a");
            link.href = "flashcard.html";
            link.className = "btn btn-sm btn-custom";
            link.textContent = "Học ngay";

            body.appendChild(title);
            body.appendChild(count);
            body.appendChild(link);

            col.appendChild(img);
            col.appendChild(body);
            LoadCard.appendChild(col);
        });
    }

    if (formTaoBoTu) {
        formTaoBoTu.addEventListener("submit", function (event) {
            event.preventDefault();

            const inputTen = document.getElementById("ten-bo-tu");
            const inputAnh = document.getElementById("anh-bo-tu");
            const textareaTu = document.getElementById("danh-sach-tu");

            const tenBoTu = inputTen ? inputTen.value.trim() : "";
            const anhBoTu = inputAnh ? inputAnh.value.trim() : "";
            const chuoiTu = textareaTu ? textareaTu.value.trim() : "";

            if (!tenBoTu || !chuoiTu) return;

            const danhSachTu = tachDanhSachTu(chuoiTu);
            if (danhSachTu.length === 0) return;

            const boTuMoi = {
                name: tenBoTu,
                image: anhBoTu || "img/banner02.jpg",
                soTu: danhSachTu.length,
                tuVung: danhSachTu,
                isCustom: true
            };

            const danhSachHienTai = layBoTuNguoiDung();
            danhSachHienTai.push(boTuMoi);
            luuBoTuNguoiDung(danhSachHienTai);

            loadcards();
            formTaoBoTu.reset();
            LoadCard?.scrollIntoView({ behavior: "smooth", block: "nearest" });
        });
    }

    loadcards();
});
