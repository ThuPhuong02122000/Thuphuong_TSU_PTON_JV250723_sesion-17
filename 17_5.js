function login() {
    let user = document.getElementById("username").value.trim();
    let pass = document.getElementById("password").value.trim();

    if (user === "huanrose@gmail.com" && pass === "123456") {
        alert("✅ Đăng nhập thành công!");
    } else {
        alert("❌ Đăng nhập thất bại! Sai tài khoản hoặc mật khẩu.");
    }
}