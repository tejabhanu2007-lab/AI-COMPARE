const promptBox = document.getElementById("prompt");
const generateBtn = document.getElementById("generateBtn");

const geminiBox = document.getElementById("gemini");
const llamaBox = document.getElementById("llama");
const deepseekBox = document.getElementById("deepseek");

generateBtn.addEventListener("click", generateResponses);

async function generateResponses() {

    const prompt = promptBox.value.trim();

    if (prompt === "") {
        alert("Please enter a prompt.");
        return;
    }

    generateBtn.disabled = true;
    generateBtn.textContent = "Generating...";

    geminiBox.textContent = "Thinking...";
    llamaBox.textContent = "Thinking...";
    deepseekBox.textContent = "Thinking...";

    try {

        const response = await fetch("http://127.0.0.1:8000/generate", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                prompt: prompt
            })

        });

        if (!response.ok) {
            throw new Error("Server Error");
        }

        const data = await response.json();

        geminiBox.textContent = data.gemini;
        llamaBox.textContent = data.llama;
        deepseekBox.textContent = data.deepseek;

    }
    catch (error) {

        console.error(error);

        geminiBox.textContent = "Something went wrong.";
        llamaBox.textContent = "Something went wrong.";
        deepseekBox.textContent = "Something went wrong.";

    }

    generateBtn.disabled = false;
    generateBtn.textContent = "Generate";

}

document.querySelectorAll(".copy-btn").forEach(button => {

    button.addEventListener("click", () => {

        const target = button.dataset.target;

        const text = document.getElementById(target).innerText;

        navigator.clipboard.writeText(text);

        const original = button.innerText;

        button.innerText = "✓ Copied";

        setTimeout(() => {

            button.innerText = original;

        }, 1500);

    });

});