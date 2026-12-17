/** lucide-react’da brend belgilari yo‘q, shuning uchun ular shu yerda chizilgan. */
const LINKS = [
  {
    name: "Telegram",
    href: "https://t.me/insolvencyjournal_uz",
    icon: (
      <path d="M21.5 3.5 2.5 11l6.5 2.5M21.5 3.5 18 20.5l-9-7M21.5 3.5 9 13.5V20l3.5-3.8" />
    ),
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/insolvencyjournal.uz/",
    icon: (
      <>
        <rect x="2" y="2" width="20" height="20" rx="5" />
        <circle cx="12" cy="12" r="4.2" />
        <circle cx="17.5" cy="6.5" r="1.2" fill="currentColor" stroke="none" />
      </>
    ),
  },
];

export function SocialLinks({
  className = "",
  linkClassName = "",
}: {
  className?: string;
  linkClassName?: string;
}) {
  return (
    <div className={`flex flex-wrap gap-x-6 gap-y-3 ${className}`}>
      {LINKS.map((link) => (
        <a
          key={link.name}
          href={link.href}
          target="_blank"
          rel="noopener noreferrer"
          className={`inline-flex items-center gap-2 ${linkClassName}`}
        >
          <svg
            width={20}
            height={20}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden
            className="shrink-0"
          >
            {link.icon}
          </svg>
          {link.name}
        </a>
      ))}
    </div>
  );
}
