const form = document.querySelector("form");
const responseBox = document.getElementById("responseBox");

form.addEventListener("submit", async function (e) {
    e.preventDefault();

    const text = document.getElementById("textInput").value;
    const imageFile = document.getElementById("imageInput").files[0];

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

        // If your n8n returns { output: "some text" }
        if (data.output) {
            responseBox.innerHTML = data.output;
        } else {
            responseBox.innerHTML = JSON.stringify(data, null, 2);
        }

    } catch (error) {
        responseBox.innerHTML = "Error connecting to workflow.";
        console.error(error);
    }
});
