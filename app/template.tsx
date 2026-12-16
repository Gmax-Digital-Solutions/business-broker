import { PageCurtain } from "@/src/components/motion/page-curtain";

/**
 * Templates remount on navigation (unlike layouts), so the page-open curtain
 * plays once per top-level navigation.
 */
export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <>
      <PageCurtain />
      {children}
    </>
  );
}
