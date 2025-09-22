import { JSX } from "react";

interface Icon {
  icon: JSX.Element;
  url: string;
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="flex flex-col justify-between gap-y-5 border-t border-neutral-500/20 bg-neutral-100 px-7 py-2 dark:border-neutral-700/50 dark:bg-neutral-900 md:flex-row  md:items-center md:px-10">
        <div className="flex flex-col items-start justify-start gap-y-3.5">
          <a href="#" className="flex items-center gap-x-2.5">
            <h2 className="text-xl font-bold text-neutral-900 dark:text-white">
              Enspeek
            </h2>
          </a>
        </div>

        <div className="flex flex-col gap-y-5">
          <p className="text-sm text-neutral-900 dark:text-white">
            Enspeek Inc. © 2024
          </p>
        </div>
      </div>
    </footer>
  );
}