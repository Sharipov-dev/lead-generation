/**
 * Full-screen search screens (Scanning, Lead table), outside the (protected) PageShell, in the
 * onboarding's dark frame. Access is still protected: /searches is in PROTECTED_PATHS (proxy)
 * and every page calls requireSession().
 */
export default function SearchLayout({ children }: { children: React.ReactNode }) {
  return <div className="min-h-screen bg-ls-night font-ls text-ls-ink">{children}</div>;
}
