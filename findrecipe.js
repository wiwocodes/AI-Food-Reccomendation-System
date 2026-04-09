console.log("findrecipe.js loaded");
const input = document.querySelector("#aiInput");
const userInput = input.value;

input.addEventListener("keydown", async (e) =>  {

    console.log("Key pressed:", e.key);
    if (e.key === "Enter") {
        const userInput = input.value.trim();
        console.log("Input inputed");
        if (!userInput) {
            alert("Please enter ingredients first!");
            return;
        }
        console.log("Enter Pressed");
        
        console.log("Input value:", input.value);
        const res = await fetch("http://localhost:3000/ai", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ userInput }),
        });

        const data = await res.json();

        // Hide search section
        document.querySelector("#searchSection").style.display = "none";

        // Show result section
        document.querySelector("#resultSection").style.display = "block";

        // Insert recipe
        document.querySelector("#recipeOutput").innerHTML = `
            <pre>${data.reply}</pre>
        `;
    }
});

const output = document.querySelector("#resultSection");
output.classList.add("show");
document.querySelector("#aiBtn").addEventListener("click", async () => {
    const userInput = document.querySelector("#aiInput").value;

    const res = await fetch("http://localhost:3000/ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userInput }),
    });
    document.body.style.overflow = "hidden";
    const data = await res.json();
    const formatted = data.reply
        replace(/### (.*)/g, "<h2>$1</h2>")
        .replace(/\*\*(.*?)\*\*/g, "<h3>$1</h3>")
        .replace(/- (.*)/g, "<li>$1</li>")
        .replace(/\n\n/g, "<br><br>")   
        .replace(/\n/g, "<br>");


    document.querySelector("#recipeOutput").innerHTML = `
        <div class="recipe-card">
            ${formatted}
        </div>`;
    });
input.value = "";

document.querySelector("#backBtn").addEventListener("click", () => {
    document.querySelector("#aiInput").value= "";
    document.querySelector("#recipeOutput").innerHTML = "";
    document.querySelector("#resultSection").style.display = "none";
    document.querySelector("#searchSection").style.display = "block";
})
document.querySelector("#closeModal").addEventListener("click", () => {
    document.body.style.overflow = "auto";
    document.querySelector("#resultSection").style.display = "none";
});



