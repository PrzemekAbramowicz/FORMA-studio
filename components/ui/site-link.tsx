import NextLink from "next/link";
import type { ComponentProps } from "react";

type SiteLinkProps = Omit<ComponentProps<typeof NextLink>, "prefetch">;

export default function Link(props: SiteLinkProps) {
  // Static exports built on Windows can emit nested segment paths that the router requests as flat files.
  return <NextLink {...props} prefetch={false} />;
}
