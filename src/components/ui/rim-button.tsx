const arrow = (
  <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M4 12H20M14 18L20 12L14 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export function RimButton({
  white = false,
  withArrow = false,
  children,
  href,
  ...rest
}: {
  white?: boolean;
  withArrow?: boolean;
  children: React.ReactNode;
  href?: string;
} & React.ButtonHTMLAttributes<HTMLButtonElement>) {
  const cls = "dh-rim-button" + (white ? " dh-rim-button--white" : "");
  const inner = (
    <>
      {children}
      {withArrow && arrow}
    </>
  );
  if (href) {
    return (
      <a className={cls} href={href}>
        {inner}
      </a>
    );
  }
  return (
    <button className={cls} type="button" {...rest}>
      {inner}
    </button>
  );
}
