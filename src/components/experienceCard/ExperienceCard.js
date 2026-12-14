import React from "react";
import "./ExperienceCard.scss";

export default function ExperienceCard({cardInfo, isDark}) {
  const {company, companylogo, role, date, descBullets} = cardInfo;

  return (
    <article
      className={
        isDark ? "experience-card experience-card-dark" : "experience-card"
      }
    >
      {companylogo ? (
        <img className="experience-logo" src={companylogo} alt="" />
      ) : (
        <div
          className="experience-logo experience-logo-initial"
          aria-hidden="true"
        >
          {company.charAt(0)}
        </div>
      )}
      <div className="experience-details">
        <div className="experience-card-header">
          <div>
            <h3 className="experience-text-role">{role}</h3>
            <p className="experience-text-company">{company}</p>
          </div>
          {date && <p className="experience-text-date subTitle">{date}</p>}
        </div>
        <ul>
          {descBullets.map((item, i) => (
            <li key={i} className="subTitle">
              {item}
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}
