import { projects } from "./projects-data.js";

const projectsGrid = document.querySelector("#projects-grid");

function createLink(label, href, ariaLabel) {
  const link = document.createElement("a");
  link.href = href;
  link.textContent = label;
  link.setAttribute("aria-label", ariaLabel);

  if (href.startsWith("http")) {
    link.target = "_blank";
    link.rel = "noreferrer";
  }

  return link;
}

function createProjectCard(project, index) {
  const article = document.createElement("article");
  article.className = "project-card";

  const number = document.createElement("p");
  number.className = "project-number";
  number.textContent = String(index + 1).padStart(2, "0");

  const title = document.createElement("h3");
  title.textContent = project.title;

  const description = document.createElement("p");
  description.className = "project-description";
  description.textContent = project.description;

  const tags = document.createElement("ul");
  tags.className = "project-tags";
  project.tags.forEach((tag) => {
    const item = document.createElement("li");
    item.textContent = tag;
    tags.append(item);
  });

  const links = document.createElement("div");
  links.className = "project-links";
  links.append(
    createLink("Code", project.codeUrl, `${project.title} source code`)
  );

  if (project.liveUrl) {
    links.append(
      createLink("Live", project.liveUrl, `${project.title} live demo`)
    );
  }

  article.append(number, title, description, tags, links);
  return article;
}

projectsGrid.append(
  ...projects.map((project, index) => createProjectCard(project, index))
);

document.querySelector("#current-year").textContent = new Date().getFullYear();
