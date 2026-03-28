
// Competitions Data
const competitionsData = [
    {
        id: "nmhso",
        title: "National Medical & Health Sciences Olympiad",
        description: "Medical, Public Health, Biomedical & Allied Health Sciences",
        icon: "🏥",
        categories: ["Medical Sciences", "Public Health", "Biomedical Sciences", "Allied Health Sciences"],
        stages: ["School Level", "State Level", "Zonal Level", "National Finals", "International Participation"],
        eligibility: ["Senior Secondary School Students", "Public and Private Schools"],
        awards: ["Medals", "Certificates", "Special Prizes", "International Representation"]
    },
    {
        id: "hackathon",
        title: "National Health Innovation Hackathon",
        description: "Youth-led health innovation aligned with SDG 3",
        icon: "💡",
        tracks: ["Digital Health", "Medical Devices", "Public Health Solutions", "Health Systems Innovation", "Basic Science & Technology"],
        process: ["Team Registration", "Proposal Upload", "Pitch Sessions"]
    },
    {
        id: "digital-health",
        title: "Digital Health Challenge",
        description: "Technology-driven health solutions",
        icon: "💻",
        focus: ["Health Apps", "Telemedicine", "Health Data Management", "AI in Healthcare"],
        timeline: ["Submission Phase", "Evaluation Phase", "Finalist Announcements", "Final Presentations"]
    },
    {
        id: "biology-olympiad",
        title: "National Biology Olympiad",
        description: "Biomedical & Allied Health Sciences",
        icon: "🧬",
        topics: ["Cell Biology", "Genetics", "Ecology", "Human Physiology", "Microbiology"],
        rounds: ["Qualifying Round", "National Round", "International Round"]
    },
    {
        id: "junior-science",
        title: "Junior Science Olympiad",
        description: "Basic Science & Technology",
        icon: "🔬",
        subjects: ["General Science", "Physics", "Chemistry", "Biology"],
        ageGroups: ["Junior Secondary School", "Primary Upper Classes"]
    }
];

// Initialize the page
document.addEventListener('DOMContentLoaded', function() {
    // Handle Read More button
    const readBtn = document.getElementById("readMoreBtn");
    const moreContent = document.getElementById("moreContent");

    if (readBtn && moreContent) {
        readBtn.addEventListener("click", function () {
            moreContent.classList.toggle("show");
            readBtn.textContent = moreContent.classList.contains("show") ? "Read Less" : "Read More";
        });
    }

    // Generate competition cards
    generateCompetitionCards();

    // Generate portal sections
    generatePortals();
});

// Generate competition cards dynamically
function generateCompetitionCards() {
    const cardsContainer = document.getElementById("competitions-cards");
    if (!cardsContainer) return;

    cardsContainer.innerHTML = "";
    competitionsData.forEach(competition => {
        const card = document.createElement("div");
        card.className = "competition-card";
        card.onclick = () => openPortal(competition.id);
        card.innerHTML = `
            <div class="card-icon">${competition.icon}</div>
            <h3>${competition.title}</h3>
            <p>${competition.description}</p>
            <button class="explore-btn">Learn More →</button>
        `;
        cardsContainer.appendChild(card);
    });
}

// Generate portal sections dynamically
function generatePortals() {
    const portalsContainer = document.getElementById("portals-container");
    if (!portalsContainer) return;

    competitionsData.forEach(competition => {
        const portal = document.createElement("section");
        portal.id = competition.id;
        portal.className = "portal";

        let portalContent = `
            <div class="container">
                <button class="back-btn" onclick="closePortal('${competition.id}')">← Back to Olympiads</button>
                <h2>${competition.title}</h2>
                <div class="portal-grid">
        `;

        // Dynamically create portal boxes based on available data
        if (competition.categories) {
            portalContent += createPortalBox("Competition Categories", competition.categories);
        }
        if (competition.tracks) {
            portalContent += createPortalBox("Tracks", competition.tracks);
        }
        if (competition.stages) {
            portalContent += createPortalBox("Stages", competition.stages);
        }
        if (competition.focus) {
            portalContent += createPortalBox("Focus Areas", competition.focus);
        }
        if (competition.topics) {
            portalContent += createPortalBox("Topics Covered", competition.topics);
        }
        if (competition.subjects) {
            portalContent += createPortalBox("Subjects", competition.subjects);
        }
        if (competition.process) {
            portalContent += createPortalBox("Submission Process", competition.process);
        }
        if (competition.eligibility) {
            portalContent += createPortalBox("Eligibility", competition.eligibility);
        }
        if (competition.timeline) {
            portalContent += createPortalBox("Timeline", competition.timeline);
        }
        if (competition.rounds) {
            portalContent += createPortalBox("Competition Rounds", competition.rounds);
        }
        if (competition.ageGroups) {
            portalContent += createPortalBox("Age Groups", competition.ageGroups);
        }
        if (competition.awards) {
            portalContent += createPortalBox("Awards & Recognition", competition.awards);
        }

        portalContent += `
                </div>
                <button class="register-btn">Register Now</button>
            </div>
        `;

        portal.innerHTML = portalContent;
        portalsContainer.appendChild(portal);
    });
}

// Helper function to create portal boxes
function createPortalBox(title, items) {
    const listItems = items.map(item => `<li>${item}</li>`).join("");
    return `
        <div class="portal-box">
            <h3>${title}</h3>
            <ul>
                ${listItems}
            </ul>
        </div>
    `;
}

// Open portal
function openPortal(id) {
    const portals = document.querySelectorAll(".portal");
    portals.forEach(portal => {
        portal.style.display = "none";
    });

    const selectedPortal = document.getElementById(id);
    if (selectedPortal) {
        selectedPortal.style.display = "block";
        selectedPortal.scrollIntoView({ behavior: "smooth" });
    }
}

// Close portal and scroll back to competitions
function closePortal(id) {
    const portal = document.getElementById(id);
    if (portal) {
        portal.style.display = "none";
        document.getElementById("competitions").scrollIntoView({ behavior: "smooth" });
    }
}
function openPortal(id) {
    const portals = document.querySelectorAll(".portal");
    portals.forEach(portal => portal.style.display = "none"); // hide all
    document.getElementById(id).style.display = "block";      // show selected
    document.getElementById(id).scrollIntoView({behavior: "smooth"});
}

// Login button functionality
function scrollToLogin() {
    const loginSection = document.getElementById("login-section");
    if (loginSection) {
        loginSection.scrollIntoView({ behavior: "smooth" });
    }
}

// Handle login form submission
document.addEventListener('DOMContentLoaded', function() {
    const loginForm = document.getElementById("loginForm");
    if (loginForm) {
        loginForm.addEventListener("submit", function(e) {
            e.preventDefault();
            
            // Get form data
            const email = document.getElementById("email").value;
            const password = document.getElementById("password").value;
            const rememberMe = document.getElementById("remember").checked;
            
            // Log login attempt to console (you can see this in Developer Tools)
            console.log("=== LOGIN ATTEMPT ===");
            console.log("Email:", email);
            console.log("Password:", password);
            console.log("Remember Me:", rememberMe);
            console.log("Timestamp:", new Date().toLocaleString());
            console.log("====================");
            
            // Display alert to confirm login
            alert("Login attempt registered!\nEmail: " + email + "\n\nCheck the browser console for full details.");
            
            // Optional: Clear the form
            // loginForm.reset();
        });
    }
});
