
async function login(event) {
	event.preventDefault();

	var username = document.getElementById("username").value.trim();
	var password = document.getElementById("password").value;
	var loginError = document.getElementById("loginError");
	var loginButton = document.getElementById("loginButton");

	loginError.textContent = "";
	loginButton.disabled = true;
	loginButton.textContent = "Logging in...";

	try {
		var savedUsers = localStorage.getItem("registeredUsers");
		var registeredUsers = savedUsers ? JSON.parse(savedUsers) : [];
		var registeredUser = null;

		for (var i = 0; i < registeredUsers.length; i++) {
			if (registeredUsers[i].username === username &&
				registeredUsers[i].password === password) {
				registeredUser = registeredUsers[i];
				break;
			}
		}

		if (registeredUser) {
			localStorage.setItem("authToken", `local-${Date.now()}`);
			localStorage.setItem("currentUser", JSON.stringify(registeredUser.user));
			window.location.href = "profile.html";
			return;
		}

		var response = await fetch("https://dummyjson.com/auth/login", {
			method: "POST",
			headers: {
				"Content-Type": "application/json"
			},
			body: JSON.stringify({
				username,
				password,
				expiresInMins: 30
			})
		});

		var data = await response.json();

		if (!response.ok) {
			throw new Error(data.message || "Invalid username or password");
		}

		localStorage.setItem("authToken", data.accessToken || data.token);
		localStorage.setItem("currentUser", JSON.stringify(data));
		window.location.href = "profile.html";
	} catch (error) {
		loginError.textContent = error.message || "Login failed. Please try again.";
	} finally {
		loginButton.disabled = false;
		loginButton.textContent = "Login";
	}
}