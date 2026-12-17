
const contactForm = document.querySelector("form");

contactForm.addEventListener("submit", async function(event) {
    event.preventDefault();

    const name = document.querySelector(
        'input[placeholder="Enter your name"]'
    ).value;

    const email = document.querySelector(
        'input[placeholder="Enter your email"]'
    ).value;

    const message = document.querySelector(
        'textarea[placeholder="Enter your message"]'
    ).value;

    try {
        const response = await fetch(
            "http://localhost:3000/contact",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    name: name,
                    email: email,
                    message: message
                })
            }
        );

        const result = await response.json();

        alert(result.message);
        contactForm.reset();

    } catch (error) {
        alert("Unable to connect to the server!");
        console.error(error);
    }
});
