function showPage(id) {
    document.querySelectorAll('.page').forEach(p => {
        p.classList.remove('active');
    });
    document.getElementById(id).classList.add('active');
    document.getElementById("navLinks").classList.remove("show");
}

function toggleMenu() {
    document.getElementById("navLinks").classList.toggle("show");
}

function changeTheme() {
    if (document.body.style.background.includes("linear-gradient")) {
        document.body.style.background = "#111";
        document.body.style.color = "white";
    } else {
        document.body.style.background = "linear-gradient(120deg,#fdfbfb,#ebedee)";
        document.body.style.color = "#111";
    }
}