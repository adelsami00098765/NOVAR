// ===== كشف الجهاز =====
const iosStore = document.getElementById("iosStore");
const androidStore = document.getElementById("androidStore");
const ua = navigator.userAgent.toLowerCase();

const isIOS = /iphone|ipad|ipod/.test(ua);
const isAndroid = /android/.test(ua);
const isPC = !isIOS && !isAndroid;

if (isIOS) {
    if(androidStore) androidStore.style.display = "none";
} else if (isAndroid) {
    if(iosStore) iosStore.style.display = "none";
} else if (isPC) {
    if(iosStore) iosStore.style.display = "inline-block";
    if(androidStore) androidStore.style.display = "inline-block";
}

// ===== الإحصائيات =====
let visits = localStorage.getItem("novar_visits");
visits = visits ? parseInt(visits) + 1 : 1;
localStorage.setItem("novar_visits", visits);
document.getElementById("visits").textContent = visits;

let clicks = parseInt(localStorage.getItem("novar_clicks") || 0);
document.getElementById("clicks").textContent = clicks;

[iosStore, androidStore].forEach(btn => {
    if (btn) {
        btn.addEventListener("click", () => {
            clicks++;
            localStorage.setItem("novar_clicks", clicks);
            document.getElementById("clicks").textContent = clicks;
        });
    }
});

// ===== زر الوضع الداكن / الفاتح =====
const modeToggle = document.getElementById("modeToggle");

// التحقق من الوضع المحفوظ عند تحميل الصفحة
let currentMode = localStorage.getItem("novar_mode") || "light";
if (currentMode === "dark") {
    document.body.classList.add("dark-mode");
}

// عند الضغط على الزر
modeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode"); 
    if (document.body.classList.contains("dark-mode")) {
        localStorage.setItem("novar_mode", "dark");
    } else {
        localStorage.setItem("novar_mode", "light");
    }
});
