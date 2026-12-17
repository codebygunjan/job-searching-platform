import React from "react";

const ColoredDIvs = () => {
  return (
    <div className="fixed inset-0 overflow-x-hidden pointer-events-none z-0">
      <div className="fixed top-4 right-15 w-80 h-80 rounded-full bg-purple-600/30 blur-3xl" />
      <div className="w-96 h-96 fixed top-40 rounded-full bg-blue-500/20  blur-3xl" />
      <div className="fixed w-60 h-60 bottom-10 right-160 rounded-full bg-violet-900/25 blur-3xl" />
    </div>
  );
};

export default ColoredDIvs;
