// ==================================
// SKILLBRIDGE NAIJA
// COURSE MANAGEMENT SYSTEM
// ==================================


const courses = [

    {
        id: 1,
        title: "HTML & CSS",
        icon: "💻",
        level: "Beginner",
        duration: "3 Hours",
        description: "Learn how to build and style your first website.",
        video: "https://www.youtube.com/results?search_query=HTML+CSS+beginner+tutorial",
        notes: "https://developer.mozilla.org/en-US/docs/Learn_web_development",
        quiz: [
            {
                question: "What does HTML stand for?",
                options: [
                    "Hyper Text Markup Language",
                    "High Text Machine Language",
                    "Hyper Transfer Markup Language"
                ],
                answer: 0
            },
            {
                question: "What is CSS used for?",
                options: [
                    "Storing information",
                    "Styling web pages",
                    "Creating databases"
                ],
                answer: 1
            }
        ]
    },

    {
        id: 2,
        title: "Graphic Design",
        icon: "🎨",
        level: "Beginner",
        duration: "2 Hours",
        description: "Learn to create attractive graphics and designs.",
        video: "https://www.youtube.com/results?search_query=Canva+graphic+design+beginner+tutorial",
        notes: "https://www.canva.com/designschool/",
        quiz: [
            {
                question: "Which tool is popular for beginner graphic design?",
                options: ["Canva", "Notepad", "Calculator"],
                answer: 0
            },
            {
                question: "What is typography?",
                options: [
                    "Video recording",
                    "The art of arranging text",
                    "Data storage"
                ],
                answer: 1
            }
        ]
    },

    {
        id: 3,
        title: "Video Editing",
        icon: "🎬",
        level: "Beginner",
        duration: "3 Hours",
        description: "Learn to edit videos using beginner-friendly tools.",
        video: "https://www.youtube.com/results?search_query=CapCut+video+editing+beginner+tutorial",
        notes: "https://www.capcut.com/resource",
        quiz: [
            {
                question: "Which application can be used for video editing?",
                options: ["CapCut", "Excel", "Calculator"],
                answer: 0
            },
            {
                question: "What is a video transition?",
                options: [
                    "A way to move between clips",
                    "A type of keyboard",
                    "A storage device"
                ],
                answer: 0
            }
        ]
    },

    {
        id: 4,
        title: "Digital Marketing",
        icon: "📱",
        level: "Beginner",
        duration: "3 Hours",
        description: "Learn how to promote products and services online.",
        video: "https://www.youtube.com/results?search_query=digital+marketing+beginner+course",
        notes: "https://skillshop.withgoogle.com/",
        quiz: [
            {
                question: "What is digital marketing?",
                options: [
                    "Marketing using digital channels",
                    "Repairing computers",
                    "Writing computer code"
                ],
                answer: 0
            },
            {
                question: "Which is a social media platform?",
                options: ["Instagram", "Microsoft Word", "Windows Explorer"],
                answer: 0
            }
        ]
    },

    {
        id: 5,
        title: "Data Entry",
        icon: "📊",
        level: "Beginner",
        duration: "2 Hours",
        description: "Learn how to organise and manage digital information.",
        video: "https://www.youtube.com/results?search_query=data+entry+beginner+tutorial",
        notes: "https://support.microsoft.com/excel",
        quiz: [
            {
                question: "Which tool is commonly used for spreadsheets?",
                options: ["Microsoft Excel", "CapCut", "Photoshop"],
                answer: 0
            },
            {
                question: "What is data entry?",
                options: [
                    "Entering information into a system",
                    "Editing videos",
                    "Creating animations"
                ],
                answer: 0
            }
        ]
    },

    {
        id: 6,
        title: "Cybersecurity",
        icon: "🔐",
        level: "Beginner",
        duration: "3 Hours",
        description: "Understand online safety and digital protection.",
        video: "https://www.youtube.com/results?search_query=cybersecurity+beginner+course",
        notes: "https://www.cisa.gov/resources-tools",
        quiz: [
            {
                question: "What is phishing?",
                options: [
                    "A type of computer",
                    "A fraudulent attempt to obtain sensitive information",
                    "A programming language"
                ],
                answer: 1
            },
            {
                question: "Which is a good security practice?",
                options: [
                    "Sharing passwords",
                    "Using strong unique passwords",
                    "Opening every unknown link"
                ],
                answer: 1
            }
        ]
    },

    {
        id: 7,
        title: "Artificial Intelligence",
        icon: "🤖",
        level: "Beginner",
        duration: "3 Hours",
        description: "Discover AI tools and how they can improve productivity.",
        video: "https://www.youtube.com/results?search_query=artificial+intelligence+for+beginners",
        notes: "https://www.ibm.com/think/topics/artificial-intelligence",
        quiz: [
            {
                question: "What does AI stand for?",
                options: [
                    "Artificial Intelligence",
                    "Automatic Internet",
                    "Advanced Information"
                ],
                answer: 0
            },
            {
                question: "Which is an example of an AI tool?",
                options: ["ChatGPT", "A paper notebook", "A ruler"],
                answer: 0
            }
        ]
    },

    {
        id: 8,
        title: "Data Analytics",
        icon: "📈",
        level: "Intermediate",
        duration: "5 Hours",
        description: "Learn how to analyse data and discover useful insights.",
        video: "https://www.youtube.com/results?search_query=data+analytics+beginner+tutorial",
        notes: "https://www.coursera.org/articles/what-is-data-analytics",
        quiz: [
            {
                question: "What is data analytics?",
                options: [
                    "Examining data to find useful information",
                    "Designing clothes",
                    "Repairing phones"
                ],
                answer: 0
            },
            {
                question: "Which tool is used for data analysis?",
                options: ["Excel", "CapCut", "Paint"],
                answer: 0
            }
        ]
    },

    {
        id: 9,
        title: "Software Development",
        icon: "👨‍💻",
        level: "Intermediate",
        duration: "5 Hours",
        description: "Understand programming and building software applications.",
        video: "https://www.youtube.com/results?search_query=software+development+beginner+course",
        notes: "https://developer.mozilla.org/",
        quiz: [
            {
                question: "What is software?",
                options: [
                    "A set of programs and instructions",
                    "A computer table",
                    "A power cable"
                ],
                answer: 0
            },
            {
                question: "Which is a programming language?",
              options: ["JavaScript", "Instagram", "Google Chrome"],
                answer: 0
            }
        ]
    },

    {
        id: 10,
        title: "Cloud Computing",
        icon: "☁️",
        level: "Intermediate",
        duration: "4 Hours",
        description: "Understand cloud storage and online computing services.",
        video: "https://www.youtube.com/results?search_query=cloud+computing+for+beginners",
        notes: "https://aws.amazon.com/what-is-cloud-computing/",
        quiz: [
            {
                question: "What is cloud computing?",
                options: [
                    "Using internet-based computing services",
                    "Predicting the weather",
                    "Designing graphics"
                ],
                answer: 0
            },
            {
                question: "Which is a cloud service provider?",
                options: ["Amazon Web Services", "CapCut", "Canva"],
                answer: 0
            }
        ]
    }

];


// ==================================
// DISPLAY COURSES
// ==================================

const coursesGrid = document.getElementById("coursesGrid");

const searchInput = document.getElementById("courseSearch");

const levelFilter = document.getElementById("levelFilter");

const noCourses = document.getElementById("noCourses");


function getProgress(id) {

    const progress = JSON.parse(
        localStorage.getItem("skillbridgeProgress") || "{}"
    );

    return progress[id] || 0;

}


function displayCourses() {

    const searchValue = searchInput.value.toLowerCase();

    const selectedLevel = levelFilter.value;

    const filteredCourses = courses.filter(course => {

        const matchesSearch =
            course.title.toLowerCase().includes(searchValue) ||
            course.description.toLowerCase().includes(searchValue);

        const matchesLevel =
            selectedLevel === "all" ||
            course.level === selectedLevel;

        return matchesSearch && matchesLevel;

    });


    coursesGrid.innerHTML = "";


    filteredCourses.forEach(course => {

        const progress = getProgress(course.id);

        const card = document.createElement("div");

        card.className = "course-card";

        card.innerHTML = `

            <div class="course-icon">${course.icon}</div>

            <span class="course-level ${course.level === "Intermediate" ? "intermediate" : ""}">
                ${course.level}
            </span>

            <h3>${course.title}</h3>

            <p class="course-description">
                ${course.description}
            </p>

            <div class="course-meta">
                <span>⏱ ${course.duration}</span>
                <span>📶 Low Data</span>
            </div>

            <div class="course-resources">

                <a href="${course.video}" target="_blank"
                   rel="noopener noreferrer" class="resource-link">
                   ▶ Watch Video
                </a>

                <a href="${course.notes}" target="_blank"
                   rel="noopener noreferrer" class="resource-link">
                   📖 Study Notes
                </a>

            </div>

            <div class="course-progress">
                <div style="width: ${progress}%"></div>
            </div>

            <p class="progress-text">
                ${progress}% completed
            </p>

            <button class="course-start" data-id="${course.id}">
                Start Course
            </button>

        `;

        coursesGrid.appendChild(card);

    });


    noCourses.hidden = filteredCourses.length !== 0;

}


// ==================================
// SEARCH AND FILTER
// ==================================

searchInput.addEventListener("input", displayCourses);

levelFilter.addEventListener("change", displayCourses);


// ==================================
// COURSE QUIZ
// ==================================

const quizModal = document.getElementById("quizModal");

const quizContent = document.
  getElementById("quizContent");

const closeQuiz = document.getElementById("closeQuiz");

const quizTitle = document.getElementById("quizTitle");


let currentCourse = null;

let currentQuestion = 0;

let quizScore = 0;


function startQuiz(course) {

    currentCourse = course;

    currentQuestion = 0;

    quizScore = 0;

    quizTitle.textContent = course.title + " Quiz";

    quizModal.classList.add("active");

    quizModal.setAttribute("aria-hidden", "false");

    showQuestion();

}


function showQuestion() {

    const question = currentCourse.quiz[currentQuestion];

    quizContent.innerHTML = `

        <p>
            Question ${currentQuestion + 1}
            of ${currentCourse.quiz.length}
        </p>

        <h3 class="quiz-question">
            ${question.question}
        </h3>

        <div id="quizOptions"></div>

        <p id="quizFeedback" class="quiz-feedback"></p>

        <button class="quiz-next" id="quizNext" disabled>
            ${currentQuestion === currentCourse.quiz.length - 1
                ? "Finish Quiz"
                : "Next Question"}
        </button>

    `;


    const optionsContainer = document.getElementById("quizOptions");

    const feedback = document.getElementById("quizFeedback");

    const nextButton = document.getElementById("quizNext");


    question.options.forEach((option, index) => {

        const button = document.createElement("button");

        button.className = "quiz-option";

        button.textContent = option;

        button.addEventListener("click", function () {

            if (nextButton.disabled === false) return;

            const correct = index === question.answer;

            if (correct) {

                quizScore++;

                button.classList.add("correct");

                feedback.textContent = "Correct answer! Well done.";

                feedback.style.color = "#15803d";

            } else {

                button.classList.add("wrong");

                optionsContainer.children[question.answer]
                    .classList.add("correct");

                feedback.textContent = "Not quite. Review the correct answer.";

                feedback.style.color = "#dc2626";

            }


            Array.from(optionsContainer.children).forEach(optionButton => {

                optionButton.disabled = true;

            });


            nextButton.disabled = false;

        });


        optionsContainer.appendChild(button);

    });


    nextButton.addEventListener("click", function () {

        if (currentQuestion < currentCourse.quiz.length - 1) {

            currentQuestion++;

            showQuestion();

        } else {

            finishQuiz();

        }

    });

}


// ==================================
// FINISH QUIZ
// ==================================

function finishQuiz() {

    const percentage = Math.round(
        (quizScore / currentCourse.quiz.length) * 100
    );


    if (percentage >= 50) {

        saveProgress(currentCourse.id, 100);

    }


    quizContent.innerHTML = `

        <h3>Quiz Completed!</h3>

        <p>You scored ${quizScore} out of ${currentCourse.quiz.length}.</p>

        <h2>${percentage}%</h2>

        <p>
            ${percentage >= 50
                ? "Congratulations! You passed the quiz."
                : "Keep learning and try again."}
        </p>

        <button class="quiz-next" onclick="closeQuizModal()">
            Close
        </button>

    `;

    displayCourses();

}


// ==================================
// SAVE COURSE PROGRESS
// ==================================

function saveProgress(id, amount) {

    const progress = JSON.parse(
        localStorage.getItem("skillbridgeProgress") || "{}"
    );

    progress[id] = amount;

    localStorage.setItem(
        "skillbridgeProgress",
        JSON.stringify(progress)
    );

}


// ==================================
// CLOSE QUIZ
// ==================================

function closeQuizModal() {

    quizModal.classList.remove("active");

    quizModal.setAttribute("aria-hidden", "true");

}
closeQuiz.addEventListener("click", closeQuizModal);


quizModal.addEventListener("click", function(event) {

    if (event.target === quizModal) {

        closeQuizModal();

    }

});


document.addEventListener("keydown", function(event) {

    if (event.key === "Escape") {

        closeQuizModal();

    }

});


// ==================================
// START COURSE BUTTON
// ==================================

coursesGrid.addEventListener("click", function(event) {

    const button = event.target.closest(".course-start");

    if (!button) return;

    const courseId = Number(button.dataset.id);

    const course = courses.find(item => item.id === courseId);

    if (!course) return;

    startQuiz(course);

});


// ==================================
// INITIALISE
// ==================================

document.getElementById("totalCourses").textContent = courses.length;

displayCourses();

console.log("SkillBridge Learning Centre Loaded!");