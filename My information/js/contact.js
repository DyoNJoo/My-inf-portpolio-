const contactForm = document.querySelector("#contact-form");

if (contactForm) {
    const contactStatus = document.querySelector("#contact-status");
    const submitButton = contactForm.querySelector("button[type='submit']");
    const originalButtonText = submitButton.textContent;

    contactForm.addEventListener("submit", async (event) => {
        event.preventDefault();
        contactStatus.textContent = "Sending...";
        submitButton.disabled = true;
        submitButton.textContent = "Sending...";

        const formData = Object.fromEntries(new FormData(contactForm).entries());

        try {
            const response = await fetch(contactForm.action, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Accept": "application/json"
                },
                body: JSON.stringify(formData)
            });
            const result = await response.json();

            if (!response.ok || result.success === false || result.success === "false") {
                throw new Error("Contact form submission failed");
            }

            contactStatus.textContent = "Your message has been received. We will review it and respond via email.";
            contactForm.reset();
        } catch (error) {
            contactStatus.textContent = "Failed to send your message. Please try again later.";
        } finally {
            submitButton.disabled = false;
            submitButton.textContent = originalButtonText;
        }
    });
}
