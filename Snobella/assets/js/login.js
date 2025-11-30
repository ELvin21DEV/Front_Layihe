document.addEventListener("DOMContentLoaded", () => {
  
    const users = JSON.parse(localStorage.getItem("users")) || [];

    const form = document.querySelector("form");
    const emailInput = document.querySelector("#loginEmail");
    const passwordInput = document.querySelector("#loginCode"); // 2-ci input

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    form.addEventListener("submit", (e) => {
        e.preventDefault();

        const email = emailInput.value.trim();
        const password = passwordInput.value.trim();

        let errors = [];

       
        if (!emailRegex.test(email)) {
            errors.push("Email düzgün formatda deyil.");
        }

       
        if (password.length < 6) {
            errors.push("Şifrə ən azı 6 simvol olmalıdır.");
        }

       
        if (errors.length > 0) {
            Toastify({
                text: errors.join("\n"),
                duration: 4000,
                close: true,
                gravity: "top",
                position: "center",
                stopOnFocus: true,
                style: {
                    background: "#ff5a4a",
                    borderRadius: "4px",
                    color: "#fff",
                },
            }).showToast();
            return;
        }

       
        if (users.length === 0) {
            Toastify({
                text: "Hələ heç bir istifadəçi qeydiyyatdan keçməyib.",
                duration: 4000,
                close: true,
                gravity: "top",
                position: "center",
                stopOnFocus: true,
                style: {
                    background: "#ff5a4a",
                    borderRadius: "4px",
                    color: "#fff",
                },
            }).showToast();
            return;
        }

        
        const existingUser = users.find(user => user.email === email);

        if (!existingUser) {
            Toastify({
                text: "Bu email ilə qeydiyyatdan keçmiş istifadəçi tapılmadı.",
                duration: 4000,
                close: true,
                gravity: "top",
                position: "center",
                stopOnFocus: true,
                style: {
                    background: "#ff5a4a",
                    borderRadius: "4px",
                    color: "#fff",
                },
            }).showToast();
            return;
        }

       
        if (existingUser.password !== password) {
            Toastify({
                text: "Şifrə yanlışdır.",
                duration: 4000,
                close: true,
                gravity: "top",
                position: "center",
                stopOnFocus: true,
                style: {
                    background: "#ff5a4a",
                    borderRadius: "4px",
                    color: "#fff",
                },
            }).showToast();
            return;
        }

       
        localStorage.setItem("currentUser", JSON.stringify(existingUser));

        Toastify({
            text: "Uğurla daxil oldunuz!",
            duration: 1500,
            close: true,
            gravity: "top",
            position: "center",
            stopOnFocus: true,
            style: {
                background: "#4caf50",
                borderRadius: "4px",
                color: "#fff",
            },
        }).showToast();

        
        setTimeout(() => {
            window.location.href = "index.html"; 
        }, 1500);

        form.reset();
    });
});
