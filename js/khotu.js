
        document.addEventListener("DOMContentLoaded", function () {
            const oTimKiem = document.getElementById("tim-kiem-the");
            const cacNutLoc = document.querySelectorAll(".btn-filter");
            const cacThe = document.querySelectorAll(".the-tu-vung");
            const thongBaoRong = document.getElementById("khong-tim-thay");

            let nhomDangChon = "all";

            function locDanhSachThe() {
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

            // Lọc khi gõ vào ô tìm kiếm
            oTimKiem.addEventListener("input", locDanhSachThe);

            // Lọc khi bấm các nút nhóm chủ đề
            cacNutLoc.forEach(function (nut) {
                nut.addEventListener("click", function () {
                    cacNutLoc.forEach(function (n) { n.classList.remove("active"); });
                    nut.classList.add("active");
                    nhomDangChon = nut.getAttribute("data-nhom");
                    locDanhSachThe();
                });
            });
        });
    