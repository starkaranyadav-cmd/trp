async function signup(event) {
    event.preventDefault();

    var username = document.getElementById("username").value.trim();
    var email = document.getElementById("email").value.trim();
    var password = document.getElementById("password").value;
    var userError = document.getElementById("userError");

    userError.textContent = "";

    try {
        var response = await fetch("https://dummyjson.com/users/add", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                username,
                password,
                email,
                firstName: username,
                lastName: "User"
            })
        });

        var data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "Registration failed");
        }

        var savedUsers = localStorage.getItem("registeredUsers");
        var registeredUsers = savedUsers ? JSON.parse(savedUsers) : [];
        var newUser = {
            username: username,
            password: password,
            user: data
        };

        registeredUsers.push(newUser);
        localStorage.setItem("registeredUsers", JSON.stringify(registeredUsers));
        window.location.href = "login.html";
    } catch (error) {
        userError.textContent = error.message || "Registration failed. Please try again.";
    }
}
