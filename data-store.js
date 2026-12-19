// =====================================================================
//  data-store.js : แก้ไฟล์นี้ไฟล์เดียว เพื่อกำหนดว่าหน้าลิงก์มีอะไรบ้าง
// =====================================================================
//
//  url     ใส่ลิงก์เต็ม เช่น "https://www.instagram.com/ชื่อบัญชี"
//          รองรับ https://  http://  mailto:  tel:
//          ถ้ายังเว้นว่าง "" ปุ่มจะขึ้นจางๆ และกดไม่ได้
//
//  icon    ชื่อไอคอน: facebook, instagram, line, tiktok, youtube, x,
//          github, linkedin, discord, email, phone, globe, grid (ผลงาน),
//          bag (รับงาน), code, pen, chat, link
//          ถ้าใส่ชื่อที่ไม่มีในรายการ จะใช้ไอคอน link แทน
//
//  color   (ไม่ใส่ก็ได้) "orange" หรือ "black" ถ้าไม่ใส่จะสลับส้ม/ดำให้เอง
//
//  เพิ่มหรือลบรายการได้ตามใจ หน้าเว็บจะยืดหดตามจำนวนเอง
// =====================================================================

window.BIOLINK = {
  // ชื่อที่ขึ้นบนแท็บเบราว์เซอร์
  title: "Warayut",

  // ชื่อบนแถบกระดาษสีดำ
  name: "Warayut",

  // ข้อความในตราปั๊ม (\n = ขึ้นบรรทัดใหม่) ใช้ภาษาอังกฤษสั้นๆ จะพอดีวงที่สุด
  stamp: "Life\n& Work",

  // ช่องทางติดต่อ: ปุ่มกลมใต้ชื่อ
  socials: [
    { icon: "instagram", label: "IG", url: "https://www.instagram.com/wryt_fl/" },
    { icon: "line", label: "Line", url: "https://line.me/ti/p/UfLGPzb0dS" },
    { icon: "tiktok", label: "TikTok", url: "https://www.tiktok.com/@wara.bun" },
  ],

  // ลิงก์บนแผ่นกระดาษ
  links: [
    { icon: "bag", title: "จ้างงาน", desc: "ดูคิวว่างและจองงาน", url: "https://rubngan.ouanglom.men" },
    { icon: "grid", title: "ผลงาน", desc: "ผลงานที่ทำมา", url: "https://rubngan.ouanglom.men/works" },
    { icon: "github", title: "GitHub", desc: "โค้ดและโปรเจกต์ส่วนตัว", url: "https://github.com/Warayutkub" },
  ],

  // ข้อความท้ายหน้า
  footer: "© 2026 warayut - warayut.bunrattanang.fluk@gmail.com",
};
