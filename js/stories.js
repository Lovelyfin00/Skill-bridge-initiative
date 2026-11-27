const successStories = [
    {
        title: "From Beginner to Web Developer",
        skill: "Web Development",
        description: "A young learner develops web development skills through online courses and mentorship."
    },
    {
        title: "Building a Creative Career",
        skill: "Graphic Design",
        description: "A young creator learns graphic design and builds a portfolio to showcase their work."
    },
    {
        title: "Growing Through Digital Skills",
        skill: "Digital Marketing",
        description: "A learner develops digital marketing skills and discovers new career opportunities."
    }
];

const storiesContainer = document.querySelector(".stories-container");

if (storiesContainer) {
    storiesContainer.innerHTML = successStories.map(story => `
        <div class="story-card">
            <h3>${story.title}</h3>
            <p>${story.description}</p>
            <span>Skill Area: ${story.skill}</span>
            <span class="demo-label">Sample Story</span>
        </div>
    `).join("");
}

console.log("Success stories displayed:", successStories.length);