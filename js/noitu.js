document.addEventListener("DOMContentLoaded", function () {
    const duLieuNoiTu = {
        "moi-truong": {
            tenChuDe: "MÔI TRƯỜNG",
            capTu: [
                { id: "mt-1", tu: "Environment", nghia: "Môi trường" },
                { id: "mt-2", tu: "Pollution", nghia: "Sự ô nhiễm" },
                { id: "mt-3", tu: "Recycle", nghia: "Tái chế" },
                { id: "mt-4", tu: "Renewable", nghia: "Có thể tái tạo" },
                { id: "mt-5", tu: "Conservation", nghia: "Sự bảo tồn" }
            ]
        },
        "thien-nhien": {
            tenChuDe: "THIÊN NHIÊN",
            capTu: [
                { id: "tn-1", tu: "Forest", nghia: "Khu rừng" },
                { id: "tn-2", tu: "Waterfall", nghia: "Thác nước" },
                { id: "tn-3", tu: "Meadow", nghia: "Đồng cỏ" },
                { id: "tn-4", tu: "Horizon", nghia: "Đường chân trời" },
                { id: "tn-5", tu: "Breeze", nghia: "Làn gió nhẹ" }
            ]
        },
        "sinh-hoc": {
            tenChuDe: "SINH HỌC",
            capTu: [
                { id: "sh-1", tu: "Cell", nghia: "Tế bào" },
                { id: "sh-2", tu: "Ecosystem", nghia: "Hệ sinh thái" },
                { id: "sh-3", tu: "Photosynthesis", nghia: "Quá trình quang hợp" },
                { id: "sh-4", tu: "Species", nghia: "Loài sinh vật" },
                { id: "sh-5", tu: "Habitat", nghia: "Môi trường sống" }
            ]
        },
        "may-tinh": {
            tenChuDe: "MÁY TÍNH",
            capTu: [
                { id: "mtinh-1", tu: "Algorithm", nghia: "Thuật toán" },
                { id: "mtinh-2", tu: "Database", nghia: "Cơ sở dữ liệu" },
                { id: "mtinh-3", tu: "Hardware", nghia: "Phần cứng" },
                { id: "mtinh-4", tu: "Browser", nghia: "Trình duyệt web" },
                { id: "mtinh-5", tu: "Shortcut", nghia: "Phím tắt / Lối tắt" }
            ]
        }
    };

    let chuDeHienTai = "moi-truong";
    let tuDangChon = null;
    let nghiaDangChon = null;
    let daGhepThanhCong = new Set();
    let soLanSai = 0;
    let giayDaTroiQua = 0;
    let boDemThoiGian = null;
    let dangKhoaThaoTac = false;

    const chonChuDe = document.getElementById("chon-chu-de");
    const cotTuEl = document.getElementById("cot-tu-tieng-anh");
    const cotNghiaEl = document.getElementById("cot-nghia-tieng-viet");
    const thongBaoEl = document.getElementById("thong-bao-trang-thai");
    const khungTroChoi = document.getElementById("khung-tro-choi");
    const khungTongKet = document.getElementById("khung-tong-ket");

    function tronMang(mangGoc) {
        const banSao = [...mangGoc];
        for (let i = banSao.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [banSao[i], banSao[j]] = [banSao[j], banSao[i]];
        }
        return banSao;
    }

    function batDauDemGio() {
        clearInterval(boDemThoiGian);
        giayDaTroiQua = 0;
        document.getElementById("thoi-gian-choi").textContent = "Thời gian: 0s";
        boDemThoiGian = setInterval(function () {
            giayDaTroiQua++;
            document.getElementById("thoi-gian-choi").textContent = `Thời gian: ${giayDaTroiQua}s`;
        }, 1000);
    }

    function capNhatTienDo() {
        const tongSoCap = duLieuNoiTu[chuDeHienTai].capTu.length;
        const soDaGhep = daGhepThanhCong.size;
        document.getElementById("tien-do-ghep").textContent = `Đã ghép: ${soDaGhep} / ${tongSoCap} cặp`;
        document.getElementById("so-lan-sai").textContent = `Số lần chọn sai: ${soLanSai}`;
        document.getElementById("thanh-tien-do").style.width = ((soDaGhep / tongSoCap) * 100) + "%";
    }

    function khoiTaoVanChoi() {
        const duLieuChuDe = duLieuNoiTu[chuDeHienTai];
        tuDangChon = null;
        nghiaDangChon = null;
        daGhepThanhCong.clear();
        soLanSai = 0;
        dangKhoaThaoTac = false;

        khungTroChoi.classList.remove("d-none");
        khungTongKet.classList.add("d-none");
        document.getElementById("nhan-chu-de").textContent = duLieuChuDe.tenChuDe;
        thongBaoEl.textContent = "Hãy bấm vào một từ bên trái và nghĩa phù hợp bên phải để ghép cặp.";

        cotTuEl.innerHTML = "";
        cotNghiaEl.innerHTML = "";

        const danhSachTuTron = tronMang(duLieuChuDe.capTu);
        const danhSachNghiaTron = tronMang(duLieuChuDe.capTu);

        danhSachTuTron.forEach(function (item) {
            const nutTu = document.createElement("button");
            nutTu.type = "button";
            nutTu.className = "match-item";
            nutTu.dataset.id = item.id;
            nutTu.dataset.loai = "tu";
            nutTu.textContent = item.tu;
            nutTu.addEventListener("click", function () {
                xuLyChonO(nutTu);
            });
            cotTuEl.appendChild(nutTu);
        });

        danhSachNghiaTron.forEach(function (item) {
            const nutNghia = document.createElement("button");
            nutNghia.type = "button";
            nutNghia.className = "match-item";
            nutNghia.dataset.id = item.id;
            nutNghia.dataset.loai = "nghia";
            nutNghia.textContent = item.nghia;
            nutNghia.addEventListener("click", function () {
                xuLyChonO(nutNghia);
            });
            cotNghiaEl.appendChild(nutNghia);
        });

        capNhatTienDo();
        batDauDemGio();
    }

    function xuLyChonO(nut) {
        const idCuaNut = nut.dataset.id;
        const loaiCuaNut = nut.dataset.loai;

        if (dangKhoaThaoTac || daGhepThanhCong.has(idCuaNut)) return;

        if (loaiCuaNut === "tu") {
            if (tuDangChon === nut) {
                nut.classList.remove("selected");
                tuDangChon = null;
                return;
            }
            if (tuDangChon) {
                tuDangChon.classList.remove("selected");
            }
            tuDangChon = nut;
            nut.classList.add("selected");
        } else {
            if (nghiaDangChon === nut) {
                nut.classList.remove("selected");
                nghiaDangChon = null;
                return;
            }
            if (nghiaDangChon) {
                nghiaDangChon.classList.remove("selected");
            }
            nghiaDangChon = nut;
            nut.classList.add("selected");
        }

        if (tuDangChon && nghiaDangChon) {
            kiemTraCapGhep();
        }
    }

    function kiemTraCapGhep() {
        const nutTu = tuDangChon;
        const nutNghia = nghiaDangChon;

        if (nutTu.dataset.id === nutNghia.dataset.id) {
            daGhepThanhCong.add(nutTu.dataset.id);
            nutTu.classList.remove("selected");
            nutNghia.classList.remove("selected");
            nutTu.classList.add("matched");
            nutNghia.classList.add("matched");
            nutTu.disabled = true;
            nutNghia.disabled = true;

            tuDangChon = null;
            nghiaDangChon = null;
            capNhatTienDo();
            thongBaoEl.textContent = `Ghép đúng cặp "${nutTu.textContent}" — "${nutNghia.textContent}"!`;

            const tongSoCap = duLieuNoiTu[chuDeHienTai].capTu.length;
            if (daGhepThanhCong.size === tongSoCap) {
                clearInterval(boDemThoiGian);
                setTimeout(function () {
                    khungTroChoi.classList.add("d-none");
                    khungTongKet.classList.remove("d-none");
                    document.getElementById("thong-bao-tong-ket").textContent =
                        `Mơ đã ghép xong ${tongSoCap} cặp từ chủ đề ${duLieuNoiTu[chuDeHienTai].tenChuDe} trong ${giayDaTroiQua} giây (sai ${soLanSai} lần).`;
                }, 450);
            }
        } else {
            dangKhoaThaoTac = true;
            soLanSai++;
            capNhatTienDo();
            thongBaoEl.textContent = "Hai ô này chưa khớp nhau, thử chọn cặp khác nhé!";
            nutTu.classList.add("wrong");
            nutNghia.classList.add("wrong");

            setTimeout(function () {
                nutTu.classList.remove("selected", "wrong");
                nutNghia.classList.remove("selected", "wrong");
                tuDangChon = null;
                nghiaDangChon = null;
                dangKhoaThaoTac = false;
            }, 500);
        }
    }

    chonChuDe.addEventListener("change", function () {
        chuDeHienTai = this.value;
        khoiTaoVanChoi();
    });

    document.getElementById("btn-lam-moi").addEventListener("click", khoiTaoVanChoi);
    document.getElementById("btn-choi-lai").addEventListener("click", khoiTaoVanChoi);

    khoiTaoVanChoi();
});