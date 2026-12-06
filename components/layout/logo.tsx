import Link from "@/components/ui/site-link";

export function Logo({ onClick }: { onClick?: () => void } = {}) {
  return (
    <Link className="wordmark" href="/" aria-label="FORMA Studio – strona główna" onClick={onClick}>
      <span aria-hidden="true">
        FORMA<span className="wordmark-dot">.</span>
      </span>
      <span aria-hidden="true">STUDIO</span>
    </Link>
  );
}
