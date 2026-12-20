document.addEventListener("DOMContentLoaded", function () {
    const duLieuTracNghiem = {
        "moi-truong": {
            tenChuDe: "MÔI TRƯỜNG",
            cauHoi: [
                {
                    tu: "Environment",
                    phienAm: "/ɪnˈvaɪ.rən.mənt/",
                    dapAn: ["Môi trường", "Khí hậu", "Rừng nhiệt đới", "Tài nguyên"],
                    dapAnDung: 0,
                    viDu: "We should keep the environment clean. (Chúng ta nên giữ cho môi trường sạch sẽ.)"
                },
                {
                    tu: "Pollution",
                    phienAm: "/pəˈluː.ʃən/",
                    dapAn: ["Sự bảo tồn", "Sự ô nhiễm", "Năng lượng sạch", "Hệ sinh thái"],
                    dapAnDung: 1,
                    viDu: "Air pollution is a serious problem in big cities. (Ô nhiễm không khí là vấn đề nghiêm trọng ở các thành phố lớn.)"
                },
                {
                    tu: "Recycle",
                    phienAm: "/ˌriːˈsaɪ.kəl/",
                    dapAn: ["Khai thác", "Tiêu thụ", "Tái chế", "Phá hủy"],
                    dapAnDung: 2,
                    viDu: "Remember to recycle plastic bottles and paper. (Hãy nhớ tái chế chai nhựa và giấy.)"
                },
                {
                    tu: "Renewable",
                    phienAm: "/rɪˈnjuː.ə.bəl/",
                    dapAn: ["Độc hại", "Có thể tái tạo", "Cạn kiệt", "Nhân tạo"],
                    dapAnDung: 1,
                    viDu: "Solar energy is a renewable resource. (Năng lượng mặt trời là nguồn tài nguyên có thể tái tạo.)"
                },
                {
                    tu: "Conservation",
                    phienAm: "/ˌkɒn.səˈveɪ.ʃən/",
                    dapAn: ["Sự mở rộng", "Sự ô nhiễm", "Sự sản xuất", "Sự bảo tồn"],
                    dapAnDung: 3,
                    viDu: "Wildlife conservation helps save endangered animals. (Bảo tồn động vật hoang dã giúp cứu các loài có nguy cơ tuyệt chủng.)"
                }
            ]
        },
        "thien-nhien": {
            tenChuDe: "THIÊN NHIÊN",
            cauHoi: [
                {
                    tu: "Forest",
                    phienAm: "/ˈfɒr.ɪst/",
                    dapAn: ["Sa mạc", "Khu rừng", "Đại dương", "Thung lũng"],
                    dapAnDung: 1,
                    viDu: "Many birds live in this tropical forest. (Nhiều loài chim sống trong khu rừng nhiệt đới này.)"
                },
                {
                    tu: "Waterfall",
                    phienAm: "/ˈwɔː.tə.fɔːl/",
                    dapAn: ["Thác nước", "Dòng suối", "Bờ biển", "Hồ nước ngọt"],
                    dapAnDung: 0,
                    viDu: "The waterfall looks amazing after the rain. (Thác nước trông thật tuyệt sau cơn mưa.)"
                },
                {
                    tu: "Meadow",
                    phienAm: "/ˈmed.əʊ/",
                    dapAn: ["Đỉnh núi", "Hang động", "Đồng cỏ", "Bãi cát"],
                    dapAnDung: 2,
                    viDu: "Wildflowers grow across the green meadow. (Hoa dại mọc khắp đồng cỏ xanh.)"
                },
                {
                    tu: "Horizon",
                    phienAm: "/həˈraɪ.zən/",
                    dapAn: ["Đường chân trời", "Cơn bão", "Cầu vồng", "Bầu khí quyển"],
                    dapAnDung: 0,
                    viDu: "The sun slowly sank below the horizon. (Mặt trời từ từ lặn xuống dưới đường chân trời.)"
                },
                {
                    tu: "Breeze",
                    phienAm: "/briːz/",
                    dapAn: ["Sấm sét", "Mưa rào", "Sương mù", "Làn gió nhẹ"],
                    dapAnDung: 3,
                    viDu: "A cool breeze blew from the sea. (Một làn gió mát thổi từ biển vào.)"
                }
            ]
        },
        "sinh-hoc": {
            tenChuDe: "SINH HỌC",
            cauHoi: [
                {
                    tu: "Cell",
                    phienAm: "/sel/",
                    dapAn: ["Tế bào", "Mô cơ", "Hệ thần kinh", "Nhiễm sắc thể"],
                    dapAnDung: 0,
                    viDu: "Every living organism is made of cells. (Mọi sinh vật sống đều được cấu tạo từ tế bào.)"
                },
                {
                    tu: "Ecosystem",
                    phienAm: "/ˈiː.kəʊˌsɪs.təm/",
                    dapAn: ["Chuỗi thức ăn", "Hệ sinh thái", "Quá trình tiến hóa", "Di truyền học"],
                    dapAnDung: 1,
                    viDu: "Coral reefs are rich marine ecosystems. (Rạn san hô là các hệ sinh thái biển phong phú.)"
                },
                {
                    tu: "Photosynthesis",
                    phienAm: "/ˌfəʊ.təʊˈsɪn.θə.sɪs/",
                    dapAn: ["Sự hô hấp", "Sự nảy mầm", "Quá trình quang hợp", "Sự thụ phấn"],
                    dapAnDung: 2,
                    viDu: "Plants use sunlight for photosynthesis. (Thực vật sử dụng ánh sáng mặt trời để quang hợp.)"
                },
                {
                    tu: "Species",
                    phienAm: "/ˈspiː.ʃiːz/",
                    dapAn: ["Loài sinh vật", "Môi trường sống", "Quần thể", "Động vật ăn cỏ"],
                    dapAnDung: 0,
                    viDu: "Over a thousand species live in this park. (Hơn một nghìn loài sinh vật sống trong công viên này.)"
                },
                {
                    tu: "Habitat",
                    phienAm: "/ˈhæb.ɪ.tæt/",
                    dapAn: ["Thức ăn", "Kẻ săn mồi", "Chu kỳ sống", "Môi trường sống"],
                    dapAnDung: 3,
                    viDu: "The panda's natural habitat is the bamboo forest. (Môi trường sống tự nhiên của gấu trúc là rừng tre.)"
                }
            ]
        },
        "may-tinh": {
            tenChuDe: "MÁY TÍNH",
            cauHoi: [
                {
                    tu: "Algorithm",
                    phienAm: "/ˈæl.ɡə.rɪ.ðəm/",
                    dapAn: ["Phần cứng", "Thuật toán", "Màn hình", "Bộ nhớ đệm"],
                    dapAnDung: 1,
                    viDu: "Search engines use complex algorithms. (Các công cụ tìm kiếm sử dụng thuật toán phức tạp.)"
                },
                {
                    tu: "Database",
                    phienAm: "/ˈdeɪ.tə.beɪs/",
                    dapAn: ["Cơ sở dữ liệu", "Bàn phím", "Đường truyền mạng", "Hệ điều hành"],
                    dapAnDung: 0,
                    viDu: "User accounts are stored in a secure database. (Tài khoản người dùng được lưu trong cơ sở dữ liệu bảo mật.)"
                },
                {
                    tu: "Hardware",
                    phienAm: "/ˈhɑːd.weər/",
                    dapAn: ["Phần mềm", "Trình duyệt", "Phần cứng", "Ứng dụng"],
                    dapAnDung: 2,
                    viDu: "The keyboard and monitor are computer hardware. (Bàn phím và màn hình là phần cứng máy tính.)"
                },
                {
                    tu: "Browser",
                    phienAm: "/ˈbraʊ.zər/",
                    dapAn: ["Tệp tin", "Trình duyệt web", "Mật khẩu", "Máy chủ"],
                    dapAnDung: 1,
                    viDu: "Open the HTML file in your web browser. (Mở tệp HTML trong trình duyệt web của bạn.)"
                },
                {
                    tu: "Shortcut",
                    phienAm: "/ˈʃɔːt.kʌt/",
                    dapAn: ["Lỗi hệ thống", "Bản sao lưu", "Mạng không dây", "Phím tắt / Lối tắt"],
                    dapAnDung: 3,
                    viDu: "Ctrl + S is the shortcut to save a file. (Ctrl + S là phím tắt để lưu tệp.)"
                }
            ]
        }
    };

    let chuDeHienTai = "moi-truong";
    let danhSachCauHoi = [...duLieuTracNghiem[chuDeHienTai].cauHoi];
    let viTriCau = 0;
    let diem = 0;

    const chonChuDe = document.getElementById("chon-chu-de");
    const khungCauHoi = document.getElementById("khung-cau-hoi");
    const khungTongKet = document.getElementById("khung-tong-ket");
    const danhSachDapAnEl = document.getElementById("danh-sach-dap-an");
    const hopGiaiThich = document.getElementById("hop-giai-thich");
    const btnCauTiep = document.getElementById("btn-cau-tiep");

    const chuCaiDapAn = ["A", "B", "C", "D"];

    function hienThiCauHoi() {
        const cauHienTai = danhSachCauHoi[viTriCau];
        const tongSoCau = danhSachCauHoi.length;

        khungCauHoi.classList.remove("d-none");
        khungTongKet.classList.add("d-none");
        hopGiaiThich.classList.add("d-none");
        btnCauTiep.classList.add("d-none");

        document.getElementById("nhan-chu-de").textContent = duLieuTracNghiem[chuDeHienTai].tenChuDe;
        document.getElementById("tu-cau-hoi").textContent = cauHienTai.tu;
        document.getElementById("phien-am-cau-hoi").textContent = cauHienTai.phienAm;
        document.getElementById("chi-so-cau").textContent = `Câu ${viTriCau + 1} / ${tongSoCau}`;
        document.getElementById("diem-so").textContent = `Điểm: ${diem}`;

        const phanTram = ((viTriCau + 1) / tongSoCau) * 100;
        document.getElementById("thanh-tien-do").style.width = phanTram + "%";

        danhSachDapAnEl.innerHTML = "";

        cauHienTai.dapAn.forEach(function (noiDungDapAn, index) {
            const col = document.createElement("div");
            col.className = "col-md-6";

            const btn = document.createElement("button");
            btn.type = "button";
            btn.className = "option-btn";
            btn.innerHTML = `
                <span class="option-letter">${chuCaiDapAn[index]}</span>
                <span>${noiDungDapAn}</span>
            `;

            btn.addEventListener("click", function () {
                kiemTraDapAn(index, btn);
            });

            col.appendChild(btn);
            danhSachDapAnEl.appendChild(col); 
        });
    }

    function kiemTraDapAn(viTriChon, nutDuocChon) {
        const cauHienTai = danhSachCauHoi[viTriCau];
        const tatCaNut = danhSachDapAnEl.querySelectorAll(".option-btn");

        tatCaNut.forEach(function (nut) {
            nut.disabled = true;
        });

        const ketQuaChonEl = document.getElementById("ket-qua-chon");
        const viDuEl = document.getElementById("vi-du-minh-hoa");

        if (viTriChon === cauHienTai.dapAnDung) {
            nutDuocChon.classList.add("correct");
            diem++;
            document.getElementById("diem-so").textContent = `Điểm: ${diem}`;
            ketQuaChonEl.innerHTML = `<i class="bi bi-check-circle-fill me-1"></i> Chính xác! "${cauHienTai.tu}" có nghĩa là "${cauHienTai.dapAn[cauHienTai.dapAnDung]}".`;
        } else {
            nutDuocChon.classList.add("wrong");
            tatCaNut[cauHienTai.dapAnDung].classList.add("correct");
            ketQuaChonEl.innerHTML = `<i class="bi bi-x-circle-fill me-1"></i> Chưa đúng rồi! Đáp án đúng là "${cauHienTai.dapAn[cauHienTai.dapAnDung]}".`;
        }

        viDuEl.textContent = "Ví dụ: " + cauHienTai.viDu;
        hopGiaiThich.classList.remove("d-none");

        if (viTriCau === danhSachCauHoi.length - 1) {
            btnCauTiep.innerHTML = `Xem kết quả <i class="bi bi-flag-fill ms-1"></i>`;
        } else {
            btnCauTiep.innerHTML = `Câu tiếp theo <i class="bi bi-arrow-right ms-1"></i>`;
        }
        btnCauTiep.classList.remove("d-none");
    }

    btnCauTiep.addEventListener("click", function () {
        if (viTriCau < danhSachCauHoi.length - 1) {
            viTriCau++;
            hienThiCauHoi();
        } else {
            khungCauHoi.classList.add("d-none");
            khungTongKet.classList.remove("d-none");
            document.getElementById("thong-bao-ket-qua").textContent =
                `Bạn trả lời đúng ${diem} / ${danhSachCauHoi.length} câu ở chủ đề ${duLieuTracNghiem[chuDeHienTai].tenChuDe}!`;
        }
    });

    chonChuDe.addEventListener("change", function () {
        chuDeHienTai = this.value;
        danhSachCauHoi = [...duLieuTracNghiem[chuDeHienTai].cauHoi];
        viTriCau = 0;
        diem = 0;
        hienThiCauHoi();
    });

    document.getElementById("btn-tron-de").addEventListener("click", function () {
        danhSachCauHoi.sort(() => Math.random() - 0.5);
        viTriCau = 0;
        diem = 0;
        hienThiCauHoi();
    });

    document.getElementById("btn-choi-lai").addEventListener("click", function () {
        viTriCau = 0;
        diem = 0;
        hienThiCauHoi();
    });

    hienThiCauHoi();
});


// chặn chưa đăng nhập

document.addEventListener("DOMContentLoaded", function () {
    // Các trang học tập cần bảo vệ nếu mở trực tiếp bằng URL
    const cacTrangCanDangNhap = [
        "flashcard.html",
        "tracnghiem.html",
        "noitu.html",
        "khotu.html",
        "thongtincanhan.html"
    ];

    const modalEl = document.getElementById("modalYeuCauDangNhap");
    const noiDungEl = document.getElementById("noi-dung-chan-hoc");
    const modalInstance = modalEl && window.bootstrap ? new bootstrap.Modal(modalEl) : null;

    function daDangNhapChua() {
        return localStorage.getItem("daDangNhap") === "true";
    }

    function moThongBaoChan(tieuDeHoacDich) {
        if (noiDungEl) {
            noiDungEl.textContent = tieuDeHoacDich
                ? `Bạn ơi, hãy đăng nhập để sử dụng "${tieuDeHoacDich}" nhé!`
                : "Bạn ơi, đăng nhập trước rồi hẵng vào học nhé!";
        }

        if (modalInstance) {
            modalInstance.show();
        } else {
            alert("Bạn cần đăng nhập để học tiếp. Đang chuyển tới trang đăng nhập...");
            window.location.href = "dangnhap.html";
        }
    }

    // 1. Chặn khi bấm các link/nút học hoặc chơi trên trang chủ / kho từ
    document.addEventListener("click", function (event) {
        const mucDuocBam = event.target.closest("a, button");
        if (!mucDuocBam) return;

        // Cho phép bấm nút trong chính modal đăng nhập/đăng ký
        if (mucDuocBam.closest("#modalYeuCauDangNhap")) return;

        const href = (mucDuocBam.getAttribute("href") || "").toLowerCase();
        const laNutHocHoacChoi =
            mucDuocBam.dataset.yeuCauDangNhap === "true" ||
            cacTrangCanDangNhap.some(function (trang) {
                return href.includes(trang);
            });

        if (laNutHocHoacChoi && !daDangNhapChua()) {
            event.preventDefault();
            event.stopPropagation();
            const tenDich = mucDuocBam.dataset.tenTinhNang || mucDuocBam.textContent.trim();
            moThongBaoChan(tenDich);
        }
    }, true);

    // 2. Chặn khi gửi form tự tạo bộ từ trên trang chủ
    const formTaoBoTu = document.getElementById("form-tao-bo-tu");
    if (formTaoBoTu) {
        formTaoBoTu.addEventListener("submit", function (event) {
            if (!daDangNhapChua()) {
                event.preventDefault();
                event.stopPropagation();
                moThongBaoChan("Tự thêm bộ từ");
            }
        }, true);
    }

    // 3. Nếu người dùng gõ thẳng link trang học mà chưa đăng nhập thì đá về trang chủ hoặc hiện modal
    const trangHienTai = window.location.pathname.split("/").pop().toLowerCase();
    if (cacTrangCanDangNhap.includes(trangHienTai) && !daDangNhapChua()) {
        if (modalInstance) {
            modalInstance.show();
            modalEl.addEventListener("hidden.bs.modal", function () {
                if (!daDangNhapChua()) {
                    window.location.href = "trangchu.html";
                }
            }, { once: true });
        } else {
            window.location.href = "dangnhap.html";
        }
    }
});