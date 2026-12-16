
const navLinks = document.querySelectorAll(".nav-link");
const sections = document.querySelectorAll(".page-section");
const projectButton = document.querySelector('[data-go="projects"]');

function showSection(sectionId) {
    sections.forEach(section => {
        section.classList.remove("active");
    });

    navLinks.forEach(link => {
        link.classList.remove("active");
    });

    const selectedSection = document.getElementById(sectionId);
    const selectedLink = document.querySelector(
        `.nav-link[data-section="${sectionId}"]`
    );

    if (selectedSection) {
        selectedSection.classList.add("active");
    }

    if (selectedLink) {
        selectedLink.classList.add("active");
    }
}

navLinks.forEach(link => {
    link.addEventListener("click", function(event) {
        event.preventDefault();

        const sectionId = this.dataset.section;

        showSection(sectionId);
    });
});

if (projectButton) {
    projectButton.addEventListener("click", function(event) {
        event.preventDefault();
        showSection("projects");
    });
}
