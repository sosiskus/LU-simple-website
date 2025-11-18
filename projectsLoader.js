// on dom load
document.addEventListener('DOMContentLoaded', function () {
    // add event listerner to the burger menu
    const burgerMenu = document.getElementById('burger-menu');
    const navMenu = document.getElementById('nav-menu');

    burgerMenu.addEventListener('click', () => {
        navMenu.classList.toggle('show'); // add or remove the show class
    });

    // add projects to the projects section
    projects.forEach(function (projectFromList) {
        // create the div representing the project
        var project = document.createElement("div");
        project.classList.add("project");

        // create the elements for the project
        var name = document.createElement('h3');
        var image = document.createElement('img');
        image.classList.add("project-image");
        var description = document.createElement('p');
        var link = document.createElement('a');
        link.classList.add("btn");

        console.log(projectFromList);

        // set the values for the project elements
        name.innerText = projectFromList.name;
        image.src = projectFromList.img;
        image.alt = projectFromList.name + " image";
        description.innerText = projectFromList.description;
        if (projectFromList.link === "no-link") {
            link.href = "#";
            link.classList.add("disabled");
            link.innerText = "No Link Available";
        } else {
            link.href = projectFromList.link;
            link.innerText = "View Project";
        }

        link.target = "_blank";

        project.appendChild(name);
        project.appendChild(image);
        project.appendChild(description);
        project.appendChild(link);

        document.getElementById('project-list').appendChild(project);

    });
});