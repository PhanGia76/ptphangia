// config.js - Cau hinh may chu tai khoan cho Phan Gia
// Dat file nay cung thu muc goc voi index.html

window.PL_CONFIG = {
  // 1. Che do dang nhap:
  //    - "remote": gui tai khoan len may chu / Google Apps Script / Supabase / API rieng
  //    - "local" : kiem tra truc tiep trong demoUsers (CHI DUNG KHI TEST / REPO PRIVATE)
  authMode: "local",

  // 2. Dia chi may chu (dung khi authMode = "remote")
  apiUrl: "https://YOUR-AUTH-SERVER-URL/api/login",

  // 3. Thong tin lien he khi quen mat khau
  contact: "Lien he quan tri vien Phan Gia de duoc cap tai khoan.",

  // 4. Danh sach tai khoan mau (dung khi authMode = "local")
  //    Luu y: Neu repo GitHub de Public, bat ky ai cung xem duoc file nay.
  demoUsers: [
    {
      email: "sevenphandn76@gmail.com",
      password: "191314@",
      name: "Thanh vien Phan Gia",
      role: "member"
    }
  ]
};

// Tuong thich nguoc voi ma cu
window.PL_API = window.PL_CONFIG.apiUrl;
window.PL_CONTACT = window.PL_CONFIG.contact;
