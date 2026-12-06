document.addEventListener("DOMContentLoaded", function () {
    // Danh sách dữ liệu các thẻ từ vựng (Mơ sửa trực tiếp tại đây)
    const danhSachBoTu = [
        {
            ten: "Môi trường",
            nhom: "tu-nhien",
            nhanNhom: "Khoa học & Tự nhiên",
            soTu: 20,
            anh: "img/moitruong.jpg",
            linkHoc: "#"
        },
        {
            ten: "Thiên Nhiên",
            nhom: "tu-nhien",
            nhanNhom: "Khoa học & Tự nhiên",
            soTu: 20,
            anh: "img/thiennhien.jpg",
            linkHoc: "#"
        },
        {
            ten: "Sinh Học",
            nhom: "tu-nhien",
            nhanNhom: "Khoa học & Tự nhiên",
            soTu: 20,
            anh: "img/sinhhoc.jpg",
            linkHoc: "#"
        },
        {
            ten: "Máy Tính",
            nhom: "doi-song",
            nhanNhom: "Công nghệ & Đời sống",
            soTu: 20,
            anh: "img/maytinh.jpg",
            linkHoc: "#"
        },
        {
            ten: "Du Lịch",
            nhom: "doi-song",
            nhanNhom: "Công nghệ & Đời sống",
            soTu: 25,
            anh: "img/dulich.jpg",
            linkHoc: "#"
        },
        {
            ten: "Ẩm Thực",
            nhom: "doi-song",
            nhanNhom: "Công nghệ & Đời sống",
            soTu: 25,
            anh: "img/amthuc.jpg",
            linkHoc: "#"
        },
        {
            ten: "Giáo Dục",
            nhom: "hoc-thuat",
            nhanNhom: "Học thuật & IELTS",
            soTu: 30,
            anh: "img/giaoduc.jpg",
            linkHoc: "#"
        },
        {
            ten: "Lịch Sử & Văn Hóa",
            nhom: "hoc-thuat",
            nhanNhom: "Học thuật & IELTS",
            soTu: 30,
            anh: "img/lichsu.jpg",
            linkHoc: "#"
        }
    ];

    const khungDanhSach = document.getElementById("danh-sach-kho-tu");
    const oTimKiem = document.getElementById("tim-kiem-the");
    const cacNutLoc = document.querySelectorAll(".btn-filter");
    const thongBaoRong = document.getElementById("khong-tim-thay");

    let nhomDangChon = "all";

    // Hàm tạo và hiển thị thẻ từ mảng dữ liệu
    function hienThiCacThe() {
        khungDanhSach.innerHTML = "";

        danhSachBoTu.forEach(function (boTu) {
            const card = document.createElement("div");
            card.className = "card card-custom the-tu-vung";
            card.setAttribute("data-nhom", boTu.nhom);
            card.style.width = "16rem";

            const img = document.createElement("img");
            img.src = boTu.anh;
            img.alt = boTu.ten;
            img.className = "card-img-top";
            img.style.height = "130px";
            img.style.objectFit = "cover";
            img.style.backgroundColor = "#8DA432";

            const body = document.createElement("div");
            body.className = "card-body";

            const badge = document.createElement("span");
            badge.className = "badge badge-topic mb-2";
            badge.textContent = boTu.nhanNhom;

            const title = document.createElement("h4");
            title.className = "card-title fw-bold";
            title.textContent = boTu.ten;

            const count = document.createElement("p");
            count.className = "card-text";
            count.textContent = boTu.soTu + " từ";

            const btn = document.createElement("a");
            btn.href = boTu.linkHoc;
            btn.className = "btn btn-sm btn-custom w-100";
            btn.textContent = "Học ngay";

            body.appendChild(badge);
            body.appendChild(title);
            body.appendChild(count);
            body.appendChild(btn);

            card.appendChild(img);
            card.appendChild(body);

            khungDanhSach.appendChild(card);
        });

        locDanhSachThe();
    }

    // Hàm lọc theo ô tìm kiếm và nút nhóm
    function locDanhSachThe() {
        const cacThe = document.querySelectorAll(".the-tu-vung");
        const tuKhoa = oTimKiem.value.trim().toLowerCase();
        let soTheHienThi = 0;

        cacThe.forEach(function (the) {
            const tenThe = the.querySelector(".card-title").textContent.toLowerCase();
            const nhomCuaThe = the.getAttribute("data-nhom");

            const khopNhom = (nhomDangChon === "all" || nhomCuaThe === nhomDangChon);
            const khopTuKhoa = tenThe.includes(tuKhoa);

            if (khopNhom && khopTuKhoa) {
                the.style.display = "block";
                soTheHienThi++;
            } else {
                the.style.display = "none";
            }
        });

        if (soTheHienThi === 0) {
            thongBaoRong.classList.remove("d-none");
        } else {
            thongBaoRong.classList.add("d-none");
        }
    }

    oTimKiem.addEventListener("input", locDanhSachThe);

    cacNutLoc.forEach(function (nut) {
        nut.addEventListener("click", function () {
            cacNutLoc.forEach(function (n) { n.classList.remove("active"); });
            nut.classList.add("active");
            nhomDangChon = nut.getAttribute("data-nhom");
            locDanhSachThe();
        });
    });

    hienThiCacThe();
});