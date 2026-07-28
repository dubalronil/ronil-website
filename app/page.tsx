import Image from "next/image";

const GITHUB_URL = "https://github.com/dubalronil";
const LINKEDIN_URL = "https://www.linkedin.com/in/ronildubal/";

// Shared styles for the two link buttons, kept in one place so they stay in sync.
const linkButton =
  "inline-flex items-center gap-2 rounded-[10px] border border-white/15 px-[22px] py-3 text-[15px] font-semibold text-[#f5f5f7] transition hover:-translate-y-px hover:border-white/25 hover:bg-white/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3b82f6]";

// Icons live here so the long path data doesn't clutter the page markup.
function GitHubIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="currentColor"
      aria-hidden="true"
      className="shrink-0"
    >
      <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8z" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="currentColor"
      aria-hidden="true"
      className="shrink-0"
    >
      <path d="M3.6 5.4H.5V15h3.1V5.4zM2.05 4.05c1 0 1.7-.7 1.7-1.55C3.75 1.65 3.05 1 2.05 1S.35 1.65.35 2.5c0 .85.68 1.55 1.7 1.55zM15.5 15h-3.1V9.9c0-1.28-.46-2.15-1.6-2.15-.87 0-1.39.59-1.62 1.16-.08.2-.1.49-.1.77V15h-3.1s.04-8.85 0-9.6h3.1v1.36c.4-.63 1.16-1.53 2.82-1.53 2.06 0 3.6 1.35 3.6 4.25V15z" />
    </svg>
  );
}

export default function Home() {
  return (
    <>
      <main className="flex flex-1 flex-col items-center justify-center gap-7 px-6 py-20 text-center">
        <Image
          src="/ronil-pfp.jpg"
          alt="Ronil Dubal"
          width={132}
          height={132}
          priority
          className="size-[132px] rounded-full object-cover ring-1 ring-white/10"
        />

        <div className="flex max-w-[720px] flex-col items-center gap-4">
          <h1 className="text-[clamp(36px,6vw,56px)] font-semibold leading-[1.05] tracking-[-0.03em] text-[#f5f5f7]">
            Ronil Dubal
          </h1>
          <p className="text-[clamp(17px,2.4vw,20px)] font-medium tracking-[-0.01em] text-[#93c5fd]">
            Artificial Intelligence Major at UC San Diego
          </p>
          <p className="max-w-[520px] text-base leading-[1.65] text-[#a1a1aa]">
            I&apos;m a software engineer focused on full-stack development and
            applied AI. I build production-ready APIs, full-stack applications,
            and AI systems.
          </p>
        </div>

        <div className="flex flex-col items-center gap-3">
          <h2 className="text-[18px] [font-weight:650] tracking-[-0.01em] text-[#f5f5f7]">
            Get in touch
          </h2>
          <p className="text-[14px] text-[#a1a1aa]">
            Always learning, always building, and open to opportunities.
          </p>
        </div>

        <div className="mt-2 flex flex-wrap items-center justify-center gap-3">
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={linkButton}
          >
            <GitHubIcon />
            GitHub
          </a>

          <a
            href={LINKEDIN_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={linkButton}
          >
            <LinkedInIcon />
            LinkedIn
          </a>
        </div>
      </main>

      <footer className="border-t border-white/10 px-6 py-8">
        <div className="flex flex-col items-center gap-1.5 text-center">
          <p className="text-[13px] text-[#a1a1aa]">© 2026 Ronil Dubal</p>
          <p className="text-[13px] text-[#82828c]">
            Built with Next.js, React, TypeScript, and Tailwind CSS.
          </p>
        </div>
      </footer>
    </>
  );
}
