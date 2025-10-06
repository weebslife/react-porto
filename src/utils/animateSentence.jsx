import React from "react";
import { animateWord } from "./animateWord";

export const animateSentence = (sentence, prefix) => (
  <>
    {sentence.split(" ").map((word, i) => (
      <React.Fragment key={`${prefix}-${i}`}>
        {animateWord(word, `${prefix}-w${i}`)}
      </React.Fragment>
    ))}
  </>
);
