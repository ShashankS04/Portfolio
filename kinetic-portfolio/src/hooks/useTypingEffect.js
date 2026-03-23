import { useState, useEffect, useRef } from "react";

const TYPING_SPEED = 100;
const DELETING_SPEED = 60;
const PAUSE_AFTER_TYPED = 2000;
const PAUSE_AFTER_DELETED = 500;

export default function useTypingEffect(words) {
  const [display, setDisplay] = useState("");
  const [showCursor, setShowCursor] = useState(true);
  const indexRef = useRef(0);
  const charRef = useRef(0);
  const deletingRef = useRef(false);

  useEffect(() => {
    let timeout;

    const tick = () => {
      const currentWord = words[indexRef.current];
      const isDeleting = deletingRef.current;

      if (!isDeleting) {
        charRef.current++;
        setDisplay(currentWord.slice(0, charRef.current));

        if (charRef.current === currentWord.length) {
          deletingRef.current = true;
          timeout = setTimeout(tick, PAUSE_AFTER_TYPED);
          return;
        }
        timeout = setTimeout(tick, TYPING_SPEED);
      } else {
        charRef.current--;
        setDisplay(currentWord.slice(0, charRef.current));

        if (charRef.current === 0) {
          deletingRef.current = false;
          indexRef.current = (indexRef.current + 1) % words.length;
          timeout = setTimeout(tick, PAUSE_AFTER_DELETED);
          return;
        }
        timeout = setTimeout(tick, DELETING_SPEED);
      }
    };

    timeout = setTimeout(tick, PAUSE_AFTER_DELETED);
    return () => clearTimeout(timeout);
  }, [words]);

  // Blinking cursor
  useEffect(() => {
    const interval = setInterval(() => setShowCursor((v) => !v), 530);
    return () => clearInterval(interval);
  }, []);

  return { display, cursor: showCursor ? "|" : "\u00A0" };
}
