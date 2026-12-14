import React from "react";
import "./TagList.scss";

export default function TagList({tags, centered}) {
  if (!tags || !tags.length) {
    return null;
  }
  return (
    <ul className={centered ? "tag-list tag-list-centered" : "tag-list"}>
      {tags.map(tag => (
        <li key={tag}>{tag}</li>
      ))}
    </ul>
  );
}
