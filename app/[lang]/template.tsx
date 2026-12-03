/** Soft page-load transition (pure CSS, disabled under reduced motion). */
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="page-in">{children}</div>;
}
