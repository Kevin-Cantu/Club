"use client";

export default function Header() {
  return (
    <header className="sticky top-0 z-20 h-14 bg-[color:var(--white)]/90 dark:bg-[color:var(--black)]/80 backdrop-blur border-b border-[color:var(--herb-600)]/50">
      <div className="mx-auto max-w-md h-full px-3 flex items-center justify-between text-[color:var(--foreground)] dark:text-[color:var(--foreground)]">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="size-8 rounded-full [background:var(--herb-500)] text-white grid place-items-center font-bold text-xs">Logo</div>
        </div>
        {/* Título */}
        <div className="text-sm font-semibold tracking-tight">Inicio</div>
        {/* Carrito */}
        <button aria-label="Carrito" className="relative size-8 grid place-items-center rounded-full hover:bg-[color:var(--gray-100)] dark:hover:bg-[color:var(--gray-200)]/20">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="text-current">
            <circle cx="9" cy="21" r="1"/>
            <circle cx="20" cy="21" r="1"/>
            <path d="M1 1h4l2.68 12.39a2 2 0 0 0 2 1.61h7.72a2 2 0 0 0 2-1.61L23 6H6"/>
          </svg>
          <span className="absolute -top-0.5 -right-0.5 min-w-[16px] h-4 px-1 rounded-full [background:var(--orange-400)] text-[10px] text-white grid place-items-center">2</span>
        </button>
      </div>
    </header>
  );
}
