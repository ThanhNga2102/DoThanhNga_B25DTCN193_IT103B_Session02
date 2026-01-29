let username = prompt("Mời nhập tên người dùng:").trim().toUpperCase();

let role = prompt("Mời nhập vai trò:");

let account_balance = +prompt("Nhập số dư tài khoản ngân hàng:");
let card_status = prompt("Nhập trạng thái thẻ trong thư viện(true-đang hoạt động):").trim().toLowerCase();
let date = +prompt("Nhập số ngày quá hạn trả sách(0-đúng hạn):");
let roleMesseger = "";
switch (role.toLowerCase()) {
    case "admin":
        roleMesseger = "Chào Admin, bạn có toàn quyền hệ thống";
        break;
    case "student":
        roleMesseger = "Chào sinh viên, bạn có thể mượn sách";
        break;
    case "guest":
        roleMesseger = "Chào khách, bạn chỉ có thể đọc tại chỗ";
        break;
    default:
        roleMesseger = "Lỗi: Vai trò không hợp lệ!";
        break;
}
let check = username != null && (role === "admin" || role === "student") && account_balance > 0
    && card_status === "true";
if (check) {
    isAllowed = "ĐƯỢC PHÉP MƯỢN SÁCH";
} else {
    isAllowed = "YÊU CẦU BỊ TỪ CHỐI";
}
let fine = 0;
let returnStatus = "";
let warning = "";
if (date <= 0) {
    returnStatus = "Cảm ơn bạn đã trả đúng hạn";
} else if (date >= 1 && date <= 5) {
    fine = date * 5000;
    returnStatus = `Quá hạn ${date} ngày`;
} else if (date >= 6 && date <= 10) {
    fine = date * 10000;
    returnStatus = `Quá hạn ${date} ngày`;
} else if (date > 10) {
    fine = 200000;
    returnStatus = `Quá hạn ${date} ngày`;
    warning = "TÀI KHOẢN BỊ KHÓA";
}
console.log(`--- HỆ THỐNG MƯỢN TRẢ ---
Người dùng: ${username}
Quyền hạn: ${roleMesseger}
Kết quả mượn: ${isAllowed}
Tình trạng trả sách: ${returnStatus}
Tiền phạt: ${fine} VNĐ
${warning}`);