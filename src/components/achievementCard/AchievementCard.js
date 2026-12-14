import React from "react";
import "./AchievementCard.scss";

export default function AchievementCard({cardInfo, isDark}) {
  return (
    <div className={isDark ? "dark-mode certificate-card" : "certificate-card"}>
      <div className="certificate-image-div">
        {cardInfo.image ? (
          <img
            src={cardInfo.image}
            alt={cardInfo.imageAlt || ""}
            className={
              cardInfo.roundImage ? "card-image card-image-round" : "card-image"
            }
          />
        ) : (
          <i
            className={`certificate-icon ${cardInfo.icon}`}
            aria-hidden="true"
          ></i>
        )}
      </div>
      <div className="certificate-detail-div">
        <h5 className={isDark ? "dark-mode card-title" : "card-title"}>
          {cardInfo.title}
        </h5>
        <p className={isDark ? "dark-mode card-subtitle" : "card-subtitle"}>
          {cardInfo.description}
        </p>
      </div>
      <div className="certificate-card-footer">
        {cardInfo.footer.map((v, i) => {
          return (
            <a
              key={i}
              className={
                isDark ? "dark-mode certificate-tag" : "certificate-tag"
              }
              href={v.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${v.name}: ${cardInfo.title}`}
            >
              {v.name}
            </a>
          );
        })}
      </div>
    </div>
  );
}
