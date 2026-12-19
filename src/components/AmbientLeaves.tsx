export function AmbientLeaves({ light = false }: { light?: boolean }) {
  const leafColor = light ? 'text-white/45' : 'text-[#1F6F54]/25';

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-10 overflow-hidden"
    >
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        className={`animate-leaf-1 absolute right-[12%] top-0 h-5 w-5 ${leafColor}`}
        style={{ animationDelay: '0s' }}
      >
        <path d="M17 8C8 10 5.9 16.17 3.82 21.34l1.89.66l.95-2.3c.48.17.98.3 1.34.3C19 20 22 3 22 3c-1 2-8 2.25-13 3.25S2 11.5 2 13.5s1.75 3.75 1.75 3.75C7 8 17 8 17 8Z" />
      </svg>

      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        className={`animate-leaf-2 absolute right-[48%] top-0 h-4 w-4 ${leafColor}`}
        style={{ animationDelay: '7s' }}
      >
        <path d="M17 8C8 10 5.9 16.17 3.82 21.34l1.89.66l.95-2.3c.48.17.98.3 1.34.3C19 20 22 3 22 3c-1 2-8 2.25-13 3.25S2 11.5 2 13.5s1.75 3.75 1.75 3.75C7 8 17 8 17 8Z" />
      </svg>

      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        className={`animate-leaf-1 absolute right-[76%] top-0 h-3.5 w-3.5 ${
          light ? 'text-[#F3BE5F]/40' : 'text-[#D9941E]/25'
        }`}
        style={{ animationDelay: '14s' }}
      >
        <path d="M17 8C8 10 5.9 16.17 3.82 21.34l1.89.66l.95-2.3c.48.17.98.3 1.34.3C19 20 22 3 22 3c-1 2-8 2.25-13 3.25S2 11.5 2 13.5s1.75 3.75 1.75 3.75C7 8 17 8 17 8Z" />
      </svg>
    </div>
  );
}
