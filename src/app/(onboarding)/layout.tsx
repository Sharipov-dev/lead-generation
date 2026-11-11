/**
 * Full-screen onboarding, outside the (protected) PageShell. Access is still protected:
 * /onboarding is in PROTECTED_PATHS (proxy) and the page calls requireSession().
 */
export default function OnboardingLayout({ children }: { children: React.ReactNode }) {
  return <div className="min-h-screen bg-ls-night font-ls text-ls-ink">{children}</div>;
}
