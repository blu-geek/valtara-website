// Deliberately not a "SOC 2 Compliant" / "GDPR Compliant" badge — Valtara
// hasn't undergone its own audit, and claiming those certifications
// unearned is a real misrepresentation risk (AICPA restricts SOC 2 badge
// use to audited entities; GDPR has no official badge at all). This states
// the true, verifiable fact instead: the infrastructure Valtara is built on
// carries real, audited certifications.
export function TrustStrip() {
  return (
    <div className="flex flex-col items-center gap-4 border-t border-white/10 pt-8 text-center sm:flex-row sm:justify-between sm:text-left">
      <p className="text-sm text-white/50">
        Hosted on AWS and Google Cloud — SOC 2 Type II and ISO 27001 certified
        infrastructure.
      </p>
      <div className="flex items-center gap-6 opacity-70 grayscale">
        <img src="/images/trust/aws.svg" alt="Amazon Web Services" className="h-6 w-auto" />
        <img src="/images/trust/gcp.svg" alt="Google Cloud" className="h-6 w-auto" />
      </div>
    </div>
  )
}
