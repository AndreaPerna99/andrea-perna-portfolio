import { useEffect, useState } from "react";

const fullText = "<Keep The Gradient/>";

export const LoadingScreen = ({ onComplete }) => {
  const [text, setText] = useState("");

  // Type one character every 80 ms, then hold the full text for 700 ms
  useEffect(() => {
    let length = 0;
    let timeout;
    const interval = setInterval(() => {
      length++;
      setText(fullText.slice(0, length));

      if (length === fullText.length) {
        clearInterval(interval);
        timeout = setTimeout(onComplete, 700);
      }
    }, 80);

    return () => {
      clearInterval(interval);
      clearTimeout(timeout);
    };
  }, [onComplete]);

  return (
    <div className="fixed inset-0 z-50 bg-black text-gray-100 flex flex-col items-center justify-center px-4">
      <div className="mb-4 text-2xl sm:text-3xl md:text-4xl font-mono font-bold text-center break-words max-w-[90%]">
        {text} <span className="animate-blink ml-1"> | </span>
      </div>

      <div className="w-[70%] max-w-[300px] h-[2px] bg-gray-800 rounded relative overflow-hidden">
        <div className="w-[40%] h-full bg-blue-500 shadow-[0_0_15px_#3b82f6] animate-loading-bar" />
      </div>
    </div>
  );
};
