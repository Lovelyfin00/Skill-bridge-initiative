// SKILLBRIDGE NAIJA - JOBS SYSTEM

const jobOpportunities = [

    {
        id: 1,
        title: "Junior Web Developer",
        company: "Tech Solutions Nigeria",
        category: "Job",
        location: "Remote",
        description: "Work with a development team to build and maintain websites.",
        type: "Full Time"
    },

    {
        id: 2,
        title: "Graphic Design Intern",
        company: "Creative Hub",
        category: "Internship",
        location: "Lagos",
        description: "Gain practical experience in graphic design and branding.",
        type: "Internship"
    },

    {
        id: 3,
        title: "Social Media Manager",
        company: "Digital Growth Agency",
        category: "Freelance",
        location: "Remote",
        description: "Manage social media accounts and create engaging content.",
        type: "Part Time"
    },

    {
        id: 4,
        title: "Data Entry Assistant",
        company: "Global Business Services",
        category: "Job",
        location: "Abuja",
        description: "Organise, process and manage digital information.",
        type: "Full Time"
    },

    {
        id: 5,
        title: "Digital Skills Scholarship",
        company: "Future Skills Initiative",
        category: "Scholarship",
        location: "Remote",
        description: "An opportunity to develop your digital skills through training.",
        type: "Scholarship"
    },

    {
        id: 6,
        title: "Video Editing Intern",
        company: "Media Connect",
        category: "Internship",
        location: "Lagos",
        description: "Learn professional video editing and content production.",
        type: "Internship"
    }

];


// DISPLAY JOB OPPORTUNITIES

const jobsList = document.getElementById("jobsList");

function displayJobs(jobs) {

    jobsList.innerHTML = "";

    if (jobs.length === 0) {

        jobsList.innerHTML = `
            <p>No opportunities found.
            Try another search.</p>
        `;

        return;
    }

    jobs.forEach(job => {

        const jobCard = document.createElement("div");

        jobCard.className = "job-card";

        jobCard.innerHTML = `

            <span class="job-tag">${job.category}</span>

            <h3>${job.title}</h3>

            <p><strong>Company:</strong> ${job.company}</p>

            <p><strong>Location:</strong> ${job.location}</p>

            <p>${job.description}</p>

            <p><strong>Type:</strong> ${job.type}</p>

            <button onclick="applyForJob(${job.id})">
                Apply Now
            </button>

        `;

        jobsList.appendChild(jobCard);

    });

}


// SEARCH AND FILTER FUNCTION

function filterJobs() {

    const searchValue =
        document.getElementById("jobSearch")
        .value.toLowerCase();

    const categoryValue =
        document.getElementById("jobCategory").value;

    const locationValue =
        document.getElementById("jobLocation").value;

    const filteredJobs = jobOpportunities.filter(job => {

        const matchesSearch =
            job.title.toLowerCase().includes(searchValue) ||
            job.company.toLowerCase().includes(searchValue) ||
            job.description.toLowerCase().includes(searchValue);

        const matchesCategory =
            categoryValue === "all" ||
            job.category === categoryValue;

        const matchesLocation =
            locationValue === "all" ||
            job.location === locationValue;

        return matchesSearch &&
               matchesCategory &&
               matchesLocation;

    });

    displayJobs(filteredJobs);

}


// APPLY FOR JOB FUNCTION

function applyForJob(jobId) {

    const selectedJob = jobOpportunities.find(
        job => job.id === jobId
    );

    const applicantName = prompt(
        "Enter your full name:"
    );

    if (!applicantName || !applicantName.trim()) {
        alert("Please enter your name.");
        return;
    }

    const applicantEmail = prompt(
        "Enter your email address:"
    );

    if (!applicantEmail ||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(applicantEmail)) {

        alert("Please enter a valid email address.");
        return;
    }

    const application = {

        name: applicantName.trim(),

        email: applicantEmail.trim(),

        jobTitle: selectedJob.title,

        company: selectedJob.company,

        dateApplied: new Date().toLocaleDateString()

    };

    const applications = JSON.parse(
        localStorage.getItem("skillBridgeApplications") || "[]"
    );

    applications.push(application);

    localStorage.setItem(
        "skillBridgeApplications",
        JSON.stringify(applications)
    );

    alert(
        "Application submitted successfully!\n\n" +
        "Position: " + selectedJob.title
    );

}


// CONNECT SEARCH AND FILTERS

document.getElementById("jobSearch")
.addEventListener("input", filterJobs);

document.getElementById("jobCategory")
.addEventListener("change", filterJobs);

document.getElementById("jobLocation")
.addEventListener("change", filterJobs);


// INITIALISE JOB PAGE

displayJobs(jobOpportunities);

console.log("SkillBridge Naija Jobs System Loaded Successfully!");