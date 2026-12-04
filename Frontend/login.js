const loginForm = document.querySelector("#login-form");

loginForm.addEventListener("submit", async (event) => {

    event.preventDefault();

    const emailOrUsername = document.querySelector("#email").value.trim();
    const password = document.querySelector("#pass").value;

    const userData = {
        emailOrUsername,
        password
    };

    try {
        const response = await fetch(
            `${API_BASE_URL}/api/v1/users/login`,
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(userData)
            }
        );

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message || "Login failed");
        }

        const { accessToken, user } = result.data;

        sessionStorage.setItem("accessToken", accessToken);

        sessionStorage.setItem("user", JSON.stringify(user));

        alert(`Welcome back, ${user.name}!`);

        window.location.href = "index.html";

    } catch (error) {
        console.error("Login error:", error);
        alert(error.message);
    }

});
