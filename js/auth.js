// SKILLBRIDGE NAIJA - USER REGISTRATION
const signupForm = document.getElementById("signupForm");
if (signupForm) {
signupForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const fullname = document.getElementById("fullname").value.trim();
    const email = document.getElementById("email").value.trim().toLowerCase();
    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirmPassword").value;

    if (fullname === "" || email === "" || password === "" || confirmPassword === "") {
        alert("Please fill in all fields.");
        return;
    }

    if (password.length < 8) {
        alert("Password must contain at least 8 characters.");
        return;
    }

    if (password !== confirmPassword) {
        alert("Passwords do not match.");
        return;
    }

    const users = JSON.parse(localStorage.getItem("skillBridgeUsers")) || [];

    const existingUser = users.find(user => user.email === email);

    if (existingUser) {
        alert("An account with this email already exists.");
        return;
    }

    const newUser = {
        fullname: fullname,
        email: email,
        password: password
    };

    users.push(newUser);

    localStorage.setItem("skillBridgeUsers", JSON.stringify(users));

    alert("Account created successfully!");

    signupForm.reset();

});
}
// SKILLBRIDGE NAIJA - USER LOGIN

const loginForm = document.getElementById("loginForm");

if (loginForm) {

    loginForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const email = document.getElementById("loginEmail").value.trim().toLowerCase();

        const password = document.getElementById("loginPassword").value;

        // Get registered users
        const users = JSON.parse(localStorage.getItem("skillBridgeUsers")) || [];

        // Find matching account
        const loggedInUser = users.find(user =>
            user.email === email && user.password === password
        );

        if (loggedInUser) {

            // Save current user's session details
            const currentUser = {
                fullname: loggedInUser.fullname,
                email: loggedInUser.email
            };

            localStorage.setItem("skillBridgeCurrentUser", JSON.stringify(currentUser));

            alert("Login successful! Welcome, " + loggedInUser.fullname);

            window.location.href = "Dashboard.html";

        } else {

            alert("Invalid email or password. Please try again.");

        }

    });

}