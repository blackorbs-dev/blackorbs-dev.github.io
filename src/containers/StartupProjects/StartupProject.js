import React, {useContext} from "react";
import "./StartupProjects.scss";
import {bigProjects} from "../../portfolio";
import {Fade} from "react-reveal";
import StyleContext from "../../contexts/StyleContext";
import TagList from "../../components/tagList/TagList";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";

const sliderSettings = {
  dots: true,
  infinite: false,
  slidesToShow: 1,
  slidesToScroll: 1
};

function ProjectLinks({links, projectName}) {
  if (!links || !links.length) {
    return null;
  }
  return (
    <div className="project-card-footer">
      {links.map(link => (
        <a
          key={link.url}
          className="project-tag"
          href={link.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${link.name}: ${projectName}`}
        >
          {link.name}
        </a>
      ))}
    </div>
  );
}

function ProjectCard({project, isDark}) {
  const {images, icon, projectName, projectDesc, tags, footerLink} = project;
  return (
    <article
      className={
        isDark
          ? "project-card project-card-dark"
          : "project-card project-card-light"
      }
    >
      {images ? (
        <div className="slider-container">
          <Slider {...sliderSettings}>
            {images.map((image, i) => (
              <div key={image}>
                <img
                  src={image}
                  alt={`${projectName} screenshot ${i + 1}`}
                  className="slide-image"
                  loading="lazy"
                />
              </div>
            ))}
          </Slider>
        </div>
      ) : (
        <i className={`project-icon ${icon}`} aria-hidden="true"></i>
      )}
      <h3 className="project-name">{projectName}</h3>
      <p className="project-desc subTitle">{projectDesc}</p>
      <TagList tags={tags} />
      <ProjectLinks links={footerLink} projectName={projectName} />
    </article>
  );
}

export default function StartupProject() {
  const {isDark} = useContext(StyleContext);
  if (!bigProjects.display) {
    return null;
  }

  return (
    <div className="main" id="projects">
      <Fade bottom duration={1000} distance="20px">
        <div>
          <h1 className="skills-heading">{bigProjects.title}</h1>
          <p className="subTitle project-subtitle">{bigProjects.subtitle}</p>
        </div>
      </Fade>
      {[bigProjects.featured, bigProjects.projects].map((projects, i) => (
        <Fade key={i} bottom duration={1000} distance="20px">
          <div className="projects-container">
            {projects.map(project => (
              <ProjectCard
                key={project.projectName}
                project={project}
                isDark={isDark}
              />
            ))}
          </div>
        </Fade>
      ))}
    </div>
  );
}
