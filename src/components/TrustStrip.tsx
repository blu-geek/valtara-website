// Deliberately not a "SOC 2 Compliant" / "GDPR Compliant" badge — Valtara
// hasn't undergone its own audit, and claiming those certifications
// unearned is a real misrepresentation risk (AICPA restricts SOC 2 badge
// use to audited entities; GDPR has no official badge at all). The line
// also avoids naming provider certifications or claiming all hosting is on
// AWS/GCP: some Valtara properties run elsewhere (e.g. hr-suite.valtara.ai
// resolves to a Hetzner IP), and a provider's SOC 2/ISO report doesn't
// certify the apps built on it. See audit/claims-register.md.
export function TrustStrip() {
  return (
    <div className="flex flex-col items-center gap-4 border-t border-white/10 pt-8 text-center">
      <p className="text-sm text-white/50">
        Built on enterprise cloud infrastructure from providers including AWS
        and Google Cloud.
      </p>
      <div className="flex items-center gap-6 opacity-70 grayscale">
        <img src="/images/trust/aws.svg" alt="Amazon Web Services" className="h-6 w-auto" />
        <img src="/images/trust/gcp.svg" alt="Google Cloud" className="h-6 w-auto" />
      </div>
    </div>
  )
}
