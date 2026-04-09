document.querySelector(".submit").addEventListener("click", async () => {

    const username = document.querySelector("input[name='username']").value;
    const password = document.querySelector("input[name='password']").value;

    const res = await fetch("http://localhost:3000/signup", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ username, password })
    });

    const data = await res.json();
    alert(data.message);

    document.querySelector("input[name='username']").value = "";
    document.querySelector("input[name='password']").value = "";
});