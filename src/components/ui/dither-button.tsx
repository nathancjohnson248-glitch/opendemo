export function DitherButton({
  children,
  quiet = false,
  arrow = true,
  href,
  ...props
}: {
  children: React.ReactNode;
  quiet?: boolean;
  arrow?: boolean;
  href?: string;
} & React.ButtonHTMLAttributes<HTMLButtonElement>) {
  const inner = (
    <>
      {children}
      {arrow && (
        <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M3 8h9.500M8.500 4l4 4-4 4" />
        </svg>
      )}
    </>
  );
  if (href) {
    return (
      <a className="dh-dbutton" data-quiet={quiet ? "" : undefined} href={href}>
        {inner}
      </a>
    );
  }
  return (
    <button className="dh-dbutton" type="button" data-quiet={quiet ? "" : undefined} {...props}>
      {inner}
    </button>
  );
}
