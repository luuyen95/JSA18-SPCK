document.addEventListener("DOMContentLoaded", function () {
    // Chặn nếu chưa đăng nhập đúng quyền admin
    const daDangNhap = localStorage.getItem("daDangNhap") === "true";
    const vaiTro = localStorage.getItem("vaiTroDangNhap");
    const tenAdmin = localStorage.getItem("tenDangNhap") || "ngocyen";

    if (!daDangNhap || vaiTro !== "admin") {
        window.location.href = "dangnhap.html";
        return;
    }

    document.getElementById("admin-ten-hien-thi").textContent = tenAdmin;

    const STORAGE_KEY = "wordworth_admin_bo_tu";
    const boTuMacDinh = [
        { ten: "Môi trường", nhom: "tu-nhien", soTu: 20 },
        { ten: "Thiên Nhiên", nhom: "tu-nhien", soTu: 20 },
        { ten: "Sinh Học", nhom: "tu-nhien", soTu: 20 },
        { ten: "Máy Tính", nhom: "doi-song", soTu: 20 }
    ];

    const tenNhomMap = {
        "tu-nhien": "Khoa học & Tự nhiên",
        "doi-song": "Công nghệ & Đời sống",
        "hoc-thuat": "Học thuật & IELTS"
    };

    function layDanhSachBoTu() {
        const daLuu = localStorage.getItem(STORAGE_KEY);
        if (!daLuu) {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(boTuMacDinh));
            return [...boTuMacDinh];
        }
        try {
            return JSON.parse(daLuu);
        } catch (e) {
            return [...boTuMacDinh];
        }
    }

    function luuDanhSachBoTu(danhSach) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(danhSach));
    }

    function renderBang() {
        const danhSach = layDanhSachBoTu();
        const tbody = document.getElementById("bang-bo-tu-admin");
        tbody.innerHTML = "";

        let tongTu = 0;
        danhSach.forEach(function (item, index) {
            tongTu += Number(item.soTu) || 0;

            const tr = document.createElement("tr");
            tr.innerHTML = `
                <td class="fw-bold">${index + 1}</td>
                <td class="fw-bold">${item.ten}</td>
                <td>${tenNhomMap[item.nhom] || item.nhom}</td>
                <td>${item.soTu} từ</td>
                <td class="text-end">
                    <button type="button" class="btn btn-sm btn-outline-danger btn-xoa-bo-tu" data-index="${index}">
                        <i class="bi bi-trash"></i> Xóa
                    </button>
                </td>
            `;
            tbody.appendChild(tr);
        });

        document.getElementById("thong-ke-bo-tu").textContent = danhSach.length;
        document.getElementById("thong-ke-tu").textContent = tongTu;

        tbody.querySelectorAll(".btn-xoa-bo-tu").forEach(function (nut) {
            nut.addEventListener("click", function () {
                const viTri = Number(nut.dataset.index);
                const danhSachMoi = layDanhSachBoTu();
                danhSachMoi.splice(viTri, 1);
                luuDanhSachBoTu(danhSachMoi);
                renderBang();
            });
        });
    }

    document.getElementById("form-admin-them-bo-tu").addEventListener("submit", function (e) {
        e.preventDefault();
        const ten = document.getElementById("admin-ten-bo-tu").value.trim();
        const nhom = document.getElementById("admin-nhom-bo-tu").value;
        const soTu = Number(document.getElementById("admin-so-tu").value) || 20;

        if (!ten) return;

        const danhSach = layDanhSachBoTu();
        danhSach.push({ ten: ten, nhom: nhom, soTu: soTu });
        luuDanhSachBoTu(danhSach);
        renderBang();
        this.reset();
        document.getElementById("admin-so-tu").value = 20;
    });

    document.getElementById("btn-khoi-phuc-mac-dinh").addEventListener("click", function () {
        luuDanhSachBoTu([...boTuMacDinh]);
        renderBang();
    });

    document.getElementById("btn-dang-xuat-admin").addEventListener("click", function () {
        localStorage.removeItem("daDangNhap");
        localStorage.removeItem("vaiTroDangNhap");
        localStorage.removeItem("tenDangNhap");
        window.location.href = "dangnhap.html";
    });

    renderBang();
});