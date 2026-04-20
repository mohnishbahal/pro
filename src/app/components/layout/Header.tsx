"use client";

import Logo from "./Logo";

interface HeaderProps {
  variant?: "marketing" | "dashboard";
  toggleSidebar?: () => void;
  userName?: string;
  notificationCount?: number;
}

export default function Header({
  variant = "marketing",
  toggleSidebar,
  userName,
  notificationCount,
}: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 w-full bg-white/80 dark:bg-gray-900/80 backdrop-blur-lg border-b border-gray-200 dark:border-gray-800">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-3">
            {variant === "dashboard" && toggleSidebar && (
              <button
                onClick={toggleSidebar}
                aria-label="Toggle sidebar"
                className="p-2 rounded-md hover:bg-gray-100 dark:hover:bg-gray-800"
              >
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <path d="M3 6h14M3 10h14M3 14h14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
              </button>
            )}
            <Logo size="small" />
          </div>
          {variant === "dashboard" && (
            <div className="flex items-center gap-3 text-sm">
              {typeof notificationCount === "number" && notificationCount > 0 && (
                <span className="inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full bg-indigo-500 text-white text-xs">
                  {notificationCount}
                </span>
              )}
              {userName && <span className="text-gray-700 dark:text-gray-200">{userName}</span>}
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
