const contactForm = document.querySelector("#contact-form");

if (contactForm) {
    const contactStatus = document.querySelector("#contact-status");
    const submitButton = contactForm.querySelector("button[type='submit']");
    const originalButtonText = submitButton.textContent;

    contactForm.addEventListener("submit", async (event) => {
        event.preventDefault();
        contactStatus.textContent = "전송 중입니다...";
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

            contactStatus.textContent = "메시지가 접수되었습니다. 확인 후 이메일로 답변드리겠습니다.";
            contactForm.reset();
        } catch (error) {
            contactStatus.textContent = "전송에 실패했습니다. 잠시 후 다시 시도해 주세요.";
        } finally {
            submitButton.disabled = false;
            submitButton.textContent = originalButtonText;
        }
    });
}
