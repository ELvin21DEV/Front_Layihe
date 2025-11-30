document.addEventListener("DOMContentLoaded", () => {
    let users = JSON.parse(localStorage.getItem("users")) || [];

    const form = document.querySelector("form");

    const emailInput = document.querySelector("#regEmail");
    const fullnameInput = document.querySelector("#regFullName");
    const passwordInput = document.querySelector("#regPassword");

    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const nameRegex = /^[A-Za-zƏəÖöÜüİıÇçŞşĞğ\s]+$/;

    form.addEventListener("submit", (e) => {
        e.preventDefault(); 

        const email = emailInput.value.trim();
        const fullname = fullnameInput.value.trim();
        const password = passwordInput.value.trim();

        let errors = [];

       
        if (!emailRegex.test(email)) {
            errors.push("Email düzgün formatda deyil.");
        }

      
        const onlyLettersCount = fullname.replace(/\s/g, "").length; 
        if (!nameRegex.test(fullname) || onlyLettersCount < 3) {
            errors.push("Ad və soyad yalnız hərflərdən ibarət olmalı və ən azı 3 hərf olmalıdır.");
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

       
        const emailExists = users.some(
            user => user.email.toLowerCase() === email.toLowerCase()
        );

        if (emailExists) {
            Toastify({
                text: "Bu email ilə artıq qeydiyyatdan keçmisiniz.",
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

        
        const newUser = {
            email: email,
            fullname: fullname,
            password: password
        };

        users.push(newUser);
        localStorage.setItem("users", JSON.stringify(users));

       
        Toastify({
            text: "Qeydiyyat uğurla tamamlandı!",
            duration: 3000,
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

        form.reset();
    });
});
