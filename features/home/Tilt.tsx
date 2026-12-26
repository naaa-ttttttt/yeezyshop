"use client";

// leans its content toward the mouse
export default function Tilt({ className, children }: { className: string; children: React.ReactNode }) {
  return (
    <div
      className={`${className} transition-transform duration-200`}
      onPointerMove={(event) => {
        if (event.pointerType !== "mouse") return;
        const box = event.currentTarget.getBoundingClientRect();
        const x = (event.clientX - box.left) / box.width - 0.5;
        const y = (event.clientY - box.top) / box.height - 0.5;
        event.currentTarget.style.transform = `perspective(900px) rotateY(${x * 10}deg) rotateX(${-y * 10}deg)`;
      }}
      onPointerLeave={(event) => (event.currentTarget.style.transform = "")}
    >
      {children}
    </div>
  );
}
