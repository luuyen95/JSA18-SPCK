   // Kho dữ liệu từ vựng theo chủ đề
        const khoDuLieuTu = {
            "moi-truong": {
                tenChuDe: "MÔI TRƯỜNG",
                danhSach: [
                    { tu: "Environment", phienAm: "/ɪnˈvaɪ.rən.mənt/", nghia: "Môi trường", viDu: "We should keep the environment clean." },
                    { tu: "Pollution", phienAm: "/pəˈluː.ʃən/", nghia: "Sự ô nhiễm", viDu: "Air pollution is a serious problem in big cities." },
                    { tu: "Recycle", phienAm: "/ˌriːˈsaɪ.kəl/", nghia: "Tái chế", viDu: "Remember to recycle plastic bottles and paper." },
                    { tu: "Renewable", phienAm: "/rɪˈnjuː.ə.bəl/", nghia: "Có thể tái tạo", viDu: "Solar energy is a renewable resource." },
                    { tu: "Conservation", phienAm: "/ˌkɒn.səˈveɪ.ʃən/", nghia: "Sự bảo tồn", viDu: "Wildlife conservation helps save endangered animals." }
                ]
            },
            "thien-nhien": {
                tenChuDe: "THIÊN NHIÊN",
                danhSach: [
                    { tu: "Forest", phienAm: "/ˈfɒr.ɪst/", nghia: "Khu rừng", viDu: "Many birds live in this tropical forest." },
                    { tu: "Waterfall", phienAm: "/ˈwɔː.tə.fɔːl/", nghia: "Thác nước", viDu: "The waterfall looks amazing after the rain." },
                    { tu: "Meadow", phienAm: "/ˈmed.əʊ/", nghia: "Đồng cỏ", viDu: "Wildflowers grow across the green meadow." },
                    { tu: "Horizon", phienAm: "/həˈraɪ.zən/", nghia: "Đường chân trời", viDu: "The sun slowly sank below the horizon." },
                    { tu: "Breeze", phienAm: "/briːz/", nghia: "Làn gió nhẹ", viDu: "A cool breeze blew from the sea." }
                ]
            },
            "sinh-hoc": {
                tenChuDe: "SINH HỌC",
                danhSach: [
                    { tu: "Cell", phienAm: "/sel/", nghia: "Tế bào", viDu: "Every living organism is made of cells." },
                    { tu: "Ecosystem", phienAm: "/ˈiː.kəʊˌsɪs.təm/", nghia: "Hệ sinh thái", viDu: "Coral reefs are rich marine ecosystems." },
                    { tu: "Photosynthesis", phienAm: "/ˌfəʊ.təʊˈsɪn.θə.sɪs/", nghia: "Quá trình quang hợp", viDu: "Plants use sunlight for photosynthesis." },
                    { tu: "Species", phienAm: "/ˈspiː.ʃiːz/", nghia: "Loài sinh vật", viDu: "Over a thousand species live in this park." },
                    { tu: "Habitat", phienAm: "/ˈhæb.ɪ.tæt/", nghia: "Môi trường sống", viDu: "The panda's natural habitat is the bamboo forest." }
                ]
            },
            "may-tinh": {
                tenChuDe: "MÁY TÍNH",
                danhSach: [
                    { tu: "Algorithm", phienAm: "/ˈæl.ɡə.rɪ.ðəm/", nghia: "Thuật toán", viDu: "Search engines use complex algorithms." },
                    { tu: "Database", phienAm: "/ˈdeɪ.tə.beɪs/", nghia: "Cơ sở dữ liệu", viDu: "User accounts are stored in a secure database." },
                    { tu: "Hardware", phienAm: "/ˈhɑːd.weər/", nghia: "Phần cứng", viDu: "The keyboard and monitor are computer hardware." },
                    { tu: "Browser", phienAm: "/ˈbraʊ.zər/", nghia: "Trình duyệt web", viDu: "Open the HTML file in your web browser." },
                    { tu: "Shortcut", phienAm: "/ˈʃɔːt.kʌt/", nghia: "Phím tắt / Lối tắt", viDu: "Ctrl + S is the shortcut to save a file." }
                ]
            }
        };



let chuDeHienTai = "moi-truong";
        let danhSachHienTai = [...khoDuLieuTu[chuDeHienTai].danhSach];
        let viTriHienTai = 0;
        let danhSachDaThuoc = new Set();

        const theFlashcard = document.getElementById("the-flashcard");
        const chonChuDe = document.getElementById("chon-chu-de");

        function hienThiThe() {
            const duLieu = danhSachHienTai[viTriHienTai];
            const tongSo = danhSachHienTai.length;

            // Úp thẻ về mặt trước khi chuyển thẻ mới
            theFlashcard.classList.remove("is-flipped");

            document.getElementById("nhan-chu-de-truoc").textContent = khoDuLieuTu[chuDeHienTai].tenChuDe;
            document.getElementById("tu-tieng-anh").textContent = duLieu.tu;
            document.getElementById("phien-am").textContent = duLieu.phienAm;
            document.getElementById("nghia-tieng-viet").textContent = duLieu.nghia;
            document.getElementById("cau-vi-du").textContent = duLieu.viDu;

            document.getElementById("chi-so-the").textContent = `Thẻ ${viTriHienTai + 1} / ${tongSo}`;
            document.getElementById("dem-da-thuoc").textContent = `Đã thuộc: ${danhSachDaThuoc.size} từ`;

            const phanTram = ((viTriHienTai + 1) / tongSo) * 100;
            document.getElementById("thanh-tien-do").style.width = phanTram + "%";
        }

        // Bấm vào thẻ để lật
        theFlashcard.addEventListener("click", function () {
            theFlashcard.classList.toggle("is-flipped");
        });

        // Đổi chủ đề
        chonChuDe.addEventListener("change", function () {
            chuDeHienTai = this.value;
            danhSachHienTai = [...khoDuLieuTu[chuDeHienTai].danhSach];
            viTriHienTai = 0;
            danhSachDaThuoc.clear();
            hienThiThe();
        });

        // Nút thẻ trước / sau
        document.getElementById("btn-truoc").addEventListener("click", function () {
            viTriHienTai = (viTriHienTai - 1 + danhSachHienTai.length) % danhSachHienTai.length; 
            hienThiThe();
        });

        document.getElementById("btn-sau").addEventListener("click", function () {
            viTriHienTai = (viTriHienTai + 1) % danhSachHienTai.length;
            hienThiThe();
        });

        // Đánh dấu Đã thuộc & chuyển sang thẻ kế tiếp
        document.getElementById("btn-da-thuoc").addEventListener("click", function () {
            danhSachDaThuoc.add(danhSachHienTai[viTriHienTai].tu);
            viTriHienTai = (viTriHienTai + 1) % danhSachHienTai.length;
            hienThiThe();
        });

        // Đánh dấu Cần ôn lại
        document.getElementById("btn-on-lai").addEventListener("click", function () {
            danhSachDaThuoc.delete(danhSachHienTai[viTriHienTai].tu);
            viTriHienTai = (viTriHienTai + 1) % danhSachHienTai.length;
            hienThiThe();
        });

        // Trộn ngẫu nhiên danh sách thẻ
        document.getElementById("btn-tron-the").addEventListener("click", function () {
            danhSachHienTai.sort(() => Math.random() - 0.5);
            viTriHienTai = 0;
            hienThiThe();
        });

        // Phím tắt Space để lật thẻ, mũi tên trái/phải để chuyển thẻ
        document.addEventListener("keydown", function (e) {
            if (e.code === "Space") {
                e.preventDefault();
                theFlashcard.classList.toggle("is-flipped");
            } else if (e.code === "ArrowRight") {
                document.getElementById("btn-sau").click();
            } else if (e.code === "ArrowLeft") {
                document.getElementById("btn-truoc").click();
            }
        });

        hienThiThe(); 



        //chặn chưa đăng nhập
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
