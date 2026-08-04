const askBtn = document.getElementById("askAI");
const question = document.getElementById("userQuestion");
const response = document.getElementById("aiResponse");

if (askBtn) {

    askBtn.addEventListener("click", () => {

        const text = question.value.trim();

        if (text === "") {

            alert("Please enter a question.");

            return;

        }

        response.innerHTML = `
            <h3>Your Question</h3>
            <p>${text}</p>

            <hr>

            <p>
            AI integration will be connected in the next version.
            </p>
        `;

    });

}