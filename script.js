
const form = document.getElementById("workflowForm");
const responseBox = document.getElementById("responseBox");

form.addEventListener("submit", async function (e) {
    e.preventDefault();

    const text = document.getElementById("textInput").value;
    const imageFile = document.getElementById("imageInput").files[0];

    // Show loading state
    responseBox.innerHTML = "Processing...";

    const formData = new FormData();
    formData.append("text", text);

    if (imageFile) {
        formData.append("image", imageFile);
    }

    try {
        const response = await fetch("https://drew721.app.n8n.cloud/webhook/ai-agent-endpoint", {
            method: "POST",
            body: formData
        });

        const data = await response.json();

        // Display only the AI text result
        if (data.result) {
            responseBox.innerHTML = data.result;
        } else if (data.output) {
            responseBox.innerHTML = data.output;
        } else {
            // Fallback (debug view)
            responseBox.innerHTML = JSON.stringify(data, null, 2);
        }

    } catch (error) {
        responseBox.innerHTML = "Error connecting to workflow.";
        console.error("Error:", error);
    }
});
