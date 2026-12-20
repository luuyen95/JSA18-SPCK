document.addEventListener("DOMContentLoaded", function () {
    const boTuBattle = {
        "moi-truong": {
            tenChuDe: "MÔI TRƯỜNG",
            tenQuai: "Bóng Rừng Ô Nhiễm",
            cauHoi: [
                { tu: "Environment", phienAm: "/ɪnˈvaɪ.rən.mənt/", dapAn: ["Môi trường", "Khí hậu", "Tài nguyên", "Rừng rậm"], dung: 0, viDu: "Keep the environment clean." },
                { tu: "Pollution", phienAm: "/pəˈluː.ʃən/", dapAn: ["Bảo tồn", "Sự ô nhiễm", "Tái chế", "Đất đai"], dung: 1, viDu: "Air pollution harms forests." },
                { tu: "Recycle", phienAm: "/ˌriːˈsaɪ.kəl/", dapAn: ["Khai thác", "Phá hủy", "Tái chế", "Tiêu thụ"], dung: 2, viDu: "Recycle plastic bottles." },
                { tu: "Renewable", phienAm: "/rɪˈnjuː.ə.bəl/", dapAn: ["Độc hại", "Có thể tái tạo", "Cạn kiệt", "Nhân tạo"], dung: 1, viDu: "Solar power is renewable." },
                { tu: "Conservation", phienAm: "/ˌkɒn.səˈveɪ.ʃən/", dapAn: ["Mở rộng", "Khai hoang", "Ô nhiễm", "Sự bảo tồn"], dung: 3, viDu: "Wildlife conservation matters." }
            ]
        },
        "thien-nhien": {
            tenChuDe: "THIÊN NHIÊN",
            tenQuai: "Hồn Ma Thung Lũng",
            cauHoi: [
                { tu: "Forest", phienAm: "/ˈfɒr.ɪst/", dapAn: ["Sa mạc", "Khu rừng", "Đại dương", "Hang động"], dung: 1, viDu: "Birds sing in the forest." },
                { tu: "Waterfall", phienAm: "/ˈwɔː.tə.fɔːl/", dapAn: ["Thác nước", "Bờ biển", "Hồ nước", "Đỉnh núi"], dung: 0, viDu: "The waterfall roars loudly." },
                { tu: "Meadow", phienAm: "/ˈmed.əʊ/", dapAn: ["Đồi cát", "Bãi đá", "Đồng cỏ", "Đầm lầy"], dung: 2, viDu: "Flowers cover the meadow." },
                { tu: "Horizon", phienAm: "/həˈraɪ.zən/", dapAn: ["Đường chân trời", "Cầu vồng", "Mây đen", "Sương mù"], dung: 0, viDu: "Sunset on the horizon." },
                { tu: "Breeze", phienAm: "/briːz/", dapAn: ["Bão tố", "Sấm sét", "Mưa đá", "Làn gió nhẹ"], dung: 3, viDu: "A cool breeze blows." }
            ]
        },
        "sinh-hoc": {
            tenChuDe: "SINH HỌC",
            tenQuai: "Quái Bào Tử Rêu",
            cauHoi: [
                { tu: "Cell", phienAm: "/sel/", dapAn: ["Tế bào", "Mô cơ", "Xương sống", "Mạch máu"], dung: 0, viDu: "Life starts from cells." },
                { tu: "Ecosystem", phienAm: "/ˈiː.kəʊˌsɪs.təm/", dapAn: ["Chuỗi thức ăn", "Hệ sinh thái", "Tiến hóa", "Di truyền"], dung: 1, viDu: "Protect every ecosystem." },
                { tu: "Photosynthesis", phienAm: "/ˌfəʊ.təʊˈsɪn.θə.sɪs/", dapAn: ["Hô hấp", "Nảy mầm", "Quang hợp", "Thụ phấn"], dung: 2, viDu: "Leaves do photosynthesis." },
                { tu: "Species", phienAm: "/ˈspiː.ʃiːz/", dapAn: ["Loài sinh vật", "Quần thể", "Mùa vụ", "Thức ăn"], dung: 0, viDu: "Rare species live here." },
                { tu: "Habitat", phienAm: "/ˈhæb.ɪ.tæt/", dapAn: ["Con mồi", "Chu kỳ", "Độ cao", "Môi trường sống"], dung: 3, viDu: "Bamboo is panda's habitat." }
            ]
        },
        "may-tinh": {
            tenChuDe: "MÁY TÍNH",
            tenQuai: "Bóng Ma Lỗi Hệ Thống",
            cauHoi: [
                { tu: "Algorithm", phienAm: "/ˈæl.ɡə.rɪ.ðəm/", dapAn: ["Phần cứng", "Thuật toán", "Màn hình", "Cáp mạng"], dung: 1, viDu: "Sort with an algorithm." },
                { tu: "Database", phienAm: "/ˈdeɪ.tə.beɪs/", dapAn: ["Cơ sở dữ liệu", "Bàn phím", "Chuột máy", "Loa ngoài"], dung: 0, viDu: "Query the database." },
                { tu: "Hardware", phienAm: "/ˈhɑːd.weər/", dapAn: ["Phần mềm", "Trình duyệt", "Phần cứng", "Tài khoản"], dung: 2, viDu: "RAM is hardware." },
                { tu: "Browser", phienAm: "/ˈbraʊ.zər/", dapAn: ["Tệp nén", "Trình duyệt web", "Mật khẩu", "Máy in"], dung: 1, viDu: "Open in your browser." },
                { tu: "Shortcut", phienAm: "/ˈʃɔːt.kʌt/", dapAn: ["Lỗi đĩa", "Sao lưu", "Tường lửa", "Phím tắt"], dung: 3, viDu: "Use Ctrl+C shortcut." }
            ]
        }
    };

    const MAX_HP = 100;
    const CHU_CAI = ["A", "B", "C", "D"];

    let chuDe = "moi-truong";
    let cauHoiList = [];
    let viTri = 0;
    let heroHp = MAX_HP;
    let monsterHp = MAX_HP;
    let dangXuLy = false;

    const selectChuDe = document.getElementById("chon-chu-de");
    const khungDapAn = document.getElementById("khung-dap-an");
    const khungKetThuc = document.getElementById("khung-ket-thuc");
    const heroSprite = document.getElementById("hero-sprite");
    const monsterSprite = document.getElementById("monster-sprite");
    const heroBubble = document.getElementById("hero-bubble");

    function capNhatHp() {
        const satThuongMoiCau = Math.ceil(MAX_HP / cauHoiList.length);
        document.getElementById("hp-hero-text").textContent = `${Math.max(0, heroHp)} / ${MAX_HP} HP`;
        document.getElementById("hp-monster-text").textContent = `${Math.max(0, monsterHp)} / ${MAX_HP} HP`;
        document.getElementById("hp-hero-bar").style.width = `${Math.max(0, (heroHp / MAX_HP) * 100)}%`;
        document.getElementById("hp-monster-bar").style.width = `${Math.max(0, (monsterHp / MAX_HP) * 100)}%`;
        return satThuongMoiCau;
    }

    function hienThiHieuUngSo(idPopup, text) {
        const el = document.getElementById(idPopup);
        el.textContent = text;
        el.classList.remove("dmg-show");
        void el.offsetWidth;
        el.classList.add("dmg-show");
    }

    function batDauTran() {
        const duLieu = boTuBattle[chuDe];
        cauHoiList = [...duLieu.cauHoi];
        viTri = 0;
        heroHp = MAX_HP;
        monsterHp = MAX_HP;
        dangXuLy = false;

        khungKetThuc.classList.add("d-none");
        khungDapAn.classList.remove("d-none");
        document.getElementById("ten-quai").textContent = duLieu.tenQuai;
        document.getElementById("nhan-chu-de").textContent = duLieu.tenChuDe;
        capNhatHp();
        renderLuot();
    }

    function renderLuot() {
        const q = cauHoiList[viTri];
        document.getElementById("chi-so-cau").textContent = `Lượt ${viTri + 1} / ${cauHoiList.length}`;
        document.getElementById("tu-cau-hoi").textContent = q.tu;
        document.getElementById("phien-am-cau-hoi").textContent = q.phienAm;
        document.getElementById("loi-thoai").textContent = "Chọn nghĩa tiếng Việt đúng để tung đòn vào quái vật!";
        heroBubble.textContent = "...";

        khungDapAn.innerHTML = "";
        q.dapAn.forEach(function (nghia, idx) {
            const col = document.createElement("div");
            col.className = "col-sm-6";
            const btn = document.createElement("button");
            btn.type = "button";
            btn.className = "btn-answer";
            btn.textContent = `${CHU_CAI[idx]}. ${nghia}`;
            btn.addEventListener("click", function () {
                xuLyChon(idx, btn);
            });
            col.appendChild(btn);
            khungDapAn.appendChild(col);
        });
    }

    function xuLyChon(idxChon, nutBam) {
        if (dangXuLy) return;
        dangXuLy = true;

        const q = cauHoiList[viTri];
        const tatCaNut = khungDapAn.querySelectorAll(".btn-answer");
        tatCaNut.forEach(function (b) { b.disabled = true; });

        const satThuong = Math.ceil(MAX_HP / cauHoiList.length);

        if (idxChon === q.dung) {
            nutBam.classList.add("correct");
            heroBubble.textContent = "SLASH!";
            heroSprite.classList.add("hero-attack");

            setTimeout(function () {
                monsterHp = Math.max(0, monsterHp - satThuong);
                monsterSprite.classList.add("hit-shake");
                hienThiHieuUngSo("dmg-monster", `-${satThuong}`);
                capNhatHp();
                document.getElementById("loi-thoai").textContent =
                    `Chính xác! "${q.tu}" = "${q.dapAn[q.dung]}". Ví dụ: ${q.viDu}`;
            }, 180);

            setTimeout(function () {
                heroSprite.classList.remove("hero-attack");
                monsterSprite.classList.remove("hit-shake");
                chuyenBuocTiep();
            }, 950);
        } else {
            nutBam.classList.add("wrong");
            tatCaNut[q.dung].classList.add("correct");
            heroBubble.textContent = "OOPS!";
            monsterSprite.classList.add("monster-attack");

            setTimeout(function () {
                heroHp = Math.max(0, heroHp - 25);
                heroSprite.classList.add("hit-shake");
                hienThiHieuUngSo("dmg-hero", "-25");
                capNhatHp();
                document.getElementById("loi-thoai").textContent =
                    `Quái phản công! Đáp án đúng là "${q.dapAn[q.dung]}".`;
            }, 180);

            setTimeout(function () {
                monsterSprite.classList.remove("monster-attack");
                heroSprite.classList.remove("hit-shake");
                chuyenBuocTiep();
            }, 950);
        }
    }

    function chuyenBuocTiep() {
        if (monsterHp <= 0 || heroHp <= 0 || viTri >= cauHoiList.length - 1) {
            khungDapAn.classList.add("d-none");
            khungKetThuc.classList.remove("d-none");

            const thang = monsterHp <= 0 || (heroHp > 0 && monsterHp < heroHp);
            document.getElementById("tieu-de-ket-thuc").textContent =
                thang ? "Hiệp sĩ chiến thắng!" : "Quái bóng rừng đã áp đảo!";
            document.getElementById("mo-ta-ket-thuc").textContent =
                `HP Hiệp sĩ: ${heroHp} | HP Quái: ${monsterHp} (Chủ đề ${boTuBattle[chuDe].tenChuDe}).`;
            dangXuLy = false;
            return;
        }

        viTri++;
        dangXuLy = false;
        renderLuot();
    }

    selectChuDe.addEventListener("change", function () {
        chuDe = this.value;
        batDauTran();
    });

    document.getElementById("btn-choi-lai").addEventListener("click", batDauTran);

    batDauTran();
});


const arenaBox = document.querySelector(".arena-box");
const arenaFlash = document.getElementById("arena-flash");
const slashFx = document.getElementById("slash-fx");

function phatAmThanhRetro(loai) {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "square";

    if (loai === "hit") {
        osc.frequency.setValueAtTime(520, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(140, ctx.currentTime + 0.14);
    } else {
        osc.frequency.setValueAtTime(190, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(75, ctx.currentTime + 0.2);
    }

    gain.gain.setValueAtTime(0.08, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.22);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.22);
}

function kichHoatFlash(className) {
    if (!arenaFlash) return;
    arenaFlash.classList.remove("flash-hit", "flash-hurt");
    void arenaFlash.offsetWidth;
    arenaFlash.classList.add(className);
}

function kichHoatRungSan() {
    if (!arenaBox) return;
    arenaBox.classList.remove("arena-shake");
    void arenaBox.offsetWidth;
    arenaBox.classList.add("arena-shake");
}

function banHatPixel(targetEl, mau = "#EDE383") {
    if (!arenaBox || !targetEl) return;
    const rect = targetEl.getBoundingClientRect();
    const arenaRect = arenaBox.getBoundingClientRect();
    const cx = rect.left - arenaRect.left + rect.width / 2;
    const cy = rect.top - arenaRect.top + rect.height / 2;

    for (let i = 0; i < 10; i++) {
        const hạt = document.createElement("span");
        const angle = (Math.PI * 2 * i) / 10;
        const dist = 36 + Math.random() * 34;
        hạt.className = "pixel-particle";
        hạt.style.left = `${cx}px`;
        hạt.style.top = `${cy}px`;
        hạt.style.background = i % 2 === 0 ? mau : "#8DA432";
        hạt.style.setProperty("--dx", `${Math.cos(angle) * dist}px`);
        hạt.style.setProperty("--dy", `${Math.sin(angle) * dist}px`);
        arenaBox.appendChild(hạt);
        setTimeout(() => hạt.remove(), 600);
    }
}

function xuLyChon(idxChon, nutBam) {
    if (dangXuLy) return;
    dangXuLy = true;

    const q = cauHoiList[viTri];
    const tatCaNut = khungDapAn.querySelectorAll(".btn-answer");
    tatCaNut.forEach(function (b) { b.disabled = true; });

    const satThuong = Math.ceil(MAX_HP / cauHoiList.length);

    if (idxChon === q.dung) {
        nutBam.classList.add("correct");
        heroBubble.textContent = "SLASH!";
        heroSprite.classList.add("hero-attack");

        setTimeout(function () {
            monsterHp = Math.max(0, monsterHp - satThuong);
            phatAmThanhRetro("hit");
            kichHoatFlash("flash-hit");
            kichHoatRungSan();

            if (slashFx) {
                slashFx.classList.remove("active");
                void slashFx.offsetWidth;
                slashFx.classList.add("active");
            }

            monsterSprite.classList.add("hit-shake");
            banHatPixel(monsterSprite, "#EDE383");
            hienThiHieuUngSo("dmg-monster", `-${satThuong}`);
            capNhatHp();

            if (monsterHp <= 0) {
                monsterSprite.classList.add("monster-defeated");
            }

            document.getElementById("loi-thoai").textContent =
                `Chính xác! "${q.tu}" = "${q.dapAn[q.dung]}". Ví dụ: ${q.viDu}`;
        }, 180);

        setTimeout(function () {
            heroSprite.classList.remove("hero-attack");
            monsterSprite.classList.remove("hit-shake");
            chuyenBuocTiep();
        }, 1050);
    } else {
        nutBam.classList.add("wrong");
        tatCaNut[q.dung].classList.add("correct");
        heroBubble.textContent = "OOPS!";
        monsterSprite.classList.add("monster-attack");

        setTimeout(function () {
            heroHp = Math.max(0, heroHp - 25);
            phatAmThanhRetro("hurt");
            kichHoatFlash("flash-hurt");
            kichHoatRungSan();

            heroSprite.classList.add("hit-shake");
            banHatPixel(heroSprite, "#ff8577");
            hienThiHieuUngSo("dmg-hero", "-25");
            capNhatHp();
            document.getElementById("loi-thoai").textContent =
                `Quái phản công! Đáp án đúng là "${q.dapAn[q.dung]}".`;
        }, 180);

        setTimeout(function () {
            monsterSprite.classList.remove("monster-attack");
            heroSprite.classList.remove("hit-shake");
            chuyenBuocTiep();
        }, 1050);
    }
}