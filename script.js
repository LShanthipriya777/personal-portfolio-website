async function loadProjects() {
	const container = document.getElementById("projects");

	try {
		const response = await fetch("/api/projects");
		const projects = await response.json();

		projects.forEach((project) => {
			container.innerHTML += `
<div class="project">
<h3>${project.title}</h3>
<p>${project.description}</p>
<p>${project.technology}</p>
<a href="${project.github}">
GitHub
</a>
</div>
`;
		});
	} catch (error) {
		container.innerHTML = "<p>Projects are unavailable right now.</p>";
	}
}

loadProjects();