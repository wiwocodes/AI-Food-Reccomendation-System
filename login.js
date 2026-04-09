document.querySelector(".submit").addEventListener("click", async () => {

    const username = document.querySelector("#username").value;
    const password = document.querySelector("#password").value;

    try {
        const res = await fetch("http://localhost:3000/login", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ username, password })
        });

        const data = await res.json();
        alert(data.message);

        if (data.message === "Login successful!") {
            window.location.href = "home.html"; // redirect after login
        }

    } catch (error) {
        console.error("Error:", error);
        alert("Server error");
    }

});