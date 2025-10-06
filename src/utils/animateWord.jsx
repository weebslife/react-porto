import React from "react";

export const animateWord = (word, prefix) => (
  <span className="inline-flex mr-1">
    {word.split("").map((char, i) => (
      <span key={`${prefix}-${i}`} className="char inline-block">
        {char}
      </span>
    ))}
  </span>
);
