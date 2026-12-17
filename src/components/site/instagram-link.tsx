const HANDLE = "insolvencyjournal.uz";

export function InstagramLink({ className = "" }: { className?: string }) {
  return (
    <a
      href={`https://www.instagram.com/${HANDLE}/`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Instagram: @${HANDLE}`}
      className={`inline-flex w-fit items-center gap-2 ${className}`}
    >
      {/* lucide-react’da brend belgilari yo‘q. */}
      <svg
        width={20}
        height={20}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        aria-hidden
        className="shrink-0"
      >
        <rect x="2" y="2" width="20" height="20" rx="5" />
        <circle cx="12" cy="12" r="4.2" />
        <circle cx="17.5" cy="6.5" r="1.2" fill="currentColor" stroke="none" />
      </svg>
      @{HANDLE}
    </a>
  );
}
