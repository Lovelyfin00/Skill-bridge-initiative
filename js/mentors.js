// =================================
// SKILLBRIDGE NAIJA MENTORSHIP
// =================================


// GET HTML ELEMENTS

const bookingModal = document.getElementById("bookingModal");

const openBooking = document.getElementById("openBooking");

const closeBooking = document.getElementById("closeBooking");

const bookingForm = document.getElementById("bookingForm");

const bookingMessage = document.getElementById("bookingMessage");


// OPEN BOOKING MODAL

openBooking.addEventListener("click", function() {

    bookingModal.style.display = "flex";

});


// CLOSE BOOKING MODAL

closeBooking.addEventListener("click", function() {

    bookingModal.style.display = "none";

});


// CLOSE MODAL WHEN CLICKING OUTSIDE

window.addEventListener("click", function(event) {

    if (event.target === bookingModal) {

        bookingModal.style.display = "none";

    }

});


// SUBMIT MENTORSHIP REQUEST

bookingForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("studentName").value;

    const email = document.getElementById("studentEmail").value;

    const area = document.getElementById("mentorArea").value;

    const message = document.getElementById("mentorMessage").value;


    const request = {

        name: name,

        email: email,

        area: area,

        message: message,

        date: new Date().toLocaleDateString()

    };


    // SAVE REQUEST TO LOCAL STORAGE

    let requests = JSON.parse(

        localStorage.getItem("mentorRequests")

    ) || [];


    requests.push(request);


    localStorage.setItem(

        "mentorRequests",

        JSON.stringify(requests)

    );


    // DISPLAY SUCCESS MESSAGE

    bookingMessage.textContent =

        "Your mentorship request has been saved successfully!";


    // RESET FORM

    bookingForm.reset();


    console.log("Mentorship Request:", request);

});