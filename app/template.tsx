// A template re-mounts on every navigation (unlike a layout), so each page plays its entrance animation.
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="page-enter">{children}</div>;
}
