document.addEventListener("DOMContentLoaded", () => {
    
    const authLink = document.querySelector(".sign-up");
    if (!authLink) return;  

    
    const authText = authLink.querySelector("p");

    const currentUser = JSON.parse(localStorage.getItem("currentUser"));

    
    if (currentUser) {
        const firstName = currentUser.fullname
            ? currentUser.fullname.split(" ")[0]
            : currentUser.fullname;

       
        authText.textContent = `${firstName} | Sign out`;

       
        authLink.setAttribute("href", "#");

       
        authLink.addEventListener("click", (e) => {
            e.preventDefault();

            
            localStorage.removeItem("currentUser");


           
            window.location.reload();
        });

    } else {
       
        authText.textContent = "Sign up";
        authLink.setAttribute("href", "register.html"); 
    }
});
