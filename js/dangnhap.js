document.addEventListener("DOMContentLoaded", function () {
    const formDangNhap = document.getElementById("form-dang-nhap");
    if (!formDangNhap) return;

    formDangNhap.addEventListener("submit", function (event) {
        event.preventDefault();

        const username = document.getElementById("username").value.trim();
        const password = document.getElementById("password").value;

        localStorage.setItem("daDangNhap", "true");
        localStorage.setItem("tenDangNhap", username);

        if (username === "ngocyen" && password === "0123") {
            localStorage.setItem("vaiTroDangNhap", "admin");
            window.location.href = "admin.html";
        } else {
            localStorage.setItem("vaiTroDangNhap", "user");
            window.location.href = "thongtincanhan.html";
        }
    });
});