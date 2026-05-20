// ซอร์สโค้ดฝั่งควบคุมฟังก์ชันการทำงานของเว็บไซต์หน้าเดียว

document.addEventListener("DOMContentLoaded", () => {
    
    // 1. ระบบดักจับการเลื่อนหน้าจอเพื่อไฮไลท์เมนูนำทาง (Active Navigation Link)
    const sections = document.querySelectorAll("section");
    const navLinks = document.querySelectorAll(".nav-links a");

    window.addEventListener("scroll", () => {
        let currentSectionId = "";

        sections.forEach((section) => {
            const sectionTop = section.offsetTop;
            // คำนวณขอบเขตเมื่อเลื่อนหน้าจอมาถึงจุดกึ่งกลางของเซกชันนั้นๆ
            if (window.pageYOffset >= sectionTop - 150) {
                currentSectionId = section.getAttribute("id");
            }
        });

        navLinks.forEach((link) => {
            link.classList.remove("active");
            if (link.getAttribute("href") === `#${currentSectionId}`) {
                link.classList.add("active");
            }
        });
    });

    // 2. ฟังก์ชันโต้ตอบเมื่อกดที่ปุ่ม Play Overlay บนรูปหน้าแรก (สามารถนำไปขยายผลต่อได้)
    const playButton = document.querySelector(".play-button-overlay");
    if (playButton) {
        playButton.addEventListener("click", () => {
            alert("จุดนี้คุณสามารถใส่ฟังก์ชันเปิดวิดีโอแนะนำตัวแบบป็อปอัป (Modal Video) ได้ในอนาคตครับ!");
        });
    }

});