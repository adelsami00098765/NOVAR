// زر الوضع الداكن
const modeToggle = document.getElementById("modeToggle");
let currentMode = localStorage.getItem("novar_mode") || "light";
if(currentMode === "dark") document.body.classList.add("dark-mode");

modeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");
    if(document.body.classList.contains("dark-mode")) {
        localStorage.setItem("novar_mode", "dark");
    } else {
        localStorage.setItem("novar_mode", "light");
    }
});

// WhatsApp عند الضغط على زر "أضف إلى السلة"
const whatsappNumber = "966503164322"; // رقمك بدون + أو 0
const whatsappButtons = document.querySelectorAll(".whatsapp-btn");

whatsappButtons.forEach(btn => {
    btn.addEventListener("click", () => {
        const productName = btn.parentElement.getAttribute("data-name");
        const message = `مرحبًا، أريد شراء المنتج: ${productName}`;

        // تحديد الجهاز
        const ua = navigator.userAgent.toLowerCase();
        const isMobile = /iphone|ipad|ipod|android/i.test(ua);

        // رابط WhatsApp حسب الجهاز
        const url = isMobile
            ? `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`
            : `https://web.whatsapp.com/send?phone=${whatsappNumber}&text=${encodeURIComponent(message)}`;

        // فتح الرابط في نافذة جديدة
        window.open(url, "_blank");
    });
});

