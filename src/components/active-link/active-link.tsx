import Link, { LinkProps } from "next/link"
import { cn } from "@/lib/utils";
import { ReactNode } from "react";
import { useRouter } from "next/router";

type ActiveLinkProps = {
  children: ReactNode;
} & LinkProps

export const ActiveLink = ({ children, href, as }: ActiveLinkProps) => {
  const router = useRouter();
  const isCurrentPath = router.asPath === href ||
    router.asPath === as ||
    router.asPath.startsWith(String(as));

  return (
    <Link
      href={href}
      className={cn('text-sm font-medium transition-colors hover:text-blue-500', isCurrentPath ? 'text-blue-500' : 'text-muted-foreground')}
    >
      {children}
    </Link>
  )
}