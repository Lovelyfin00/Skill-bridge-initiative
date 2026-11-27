// SKILLBRIDGE NAIJA - USER DASHBOARD

document.addEventListener("DOMContentLoaded", function () {

    // Get logged-in user
    const currentUser = JSON.parse(
        localStorage.getItem("skillBridgeCurrentUser")
    );

    // Check login status
    if (!currentUser) {
        alert("Please log in to access your dashboard.");
        window.location.href = "Login.html";
        return;
    }

    // Display user's name and email
    document.getElementById("userName").textContent = currentUser.fullname;

    document.getElementById("userEmail").textContent = currentUser.email;

    // Count job applications
    const applications = JSON.parse(
        localStorage.getItem("skillBridgeApplications")
    ) || [];

    const userApplications = applications.filter(
        application => application.email.toLowerCase() === currentUser.email.toLowerCase()
    );

    document.getElementById("applicationCount").textContent =
        "You have submitted " + userApplications.length + " application(s).";

    // Logout functionality
    const logoutBtn = document.getElementById("logoutBtn");

    logoutBtn.addEventListener("click", function () {

        localStorage.removeItem("skillBridgeCurrentUser");

        alert("You have logged out successfully.");

        window.location.href = "Login.html";

    });

});

console.log("SkillBridge Naija Dashboard loaded successfully!");