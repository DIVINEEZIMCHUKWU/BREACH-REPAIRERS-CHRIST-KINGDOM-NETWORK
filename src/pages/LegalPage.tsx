import { PAGE_HERO_IMAGES } from '../config/assets';
import { MINISTRY_IDENTITY } from '../data/ministryData';
import { PageHero } from '../components/ui/MotionPrimitives';

export function LegalPage({ type }: { type: 'privacy' | 'terms' }) {
  const isPrivacy = type === 'privacy';

  return (
    <div className="bg-white">
      <PageHero
        kicker="Legal"
        title={isPrivacy ? 'Privacy Policy' : 'Terms and Conditions'}
        subtitle={`Official institutional notice placeholder for ${MINISTRY_IDENTITY.fullName} (${MINISTRY_IDENTITY.domain}).`}
        imageUrl={PAGE_HERO_IMAGES.legal}
        imageAlt={isPrivacy ? 'Privacy Policy' : 'Terms and Conditions'}
      />

      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-5 sm:px-8 space-y-6 text-[15px] leading-relaxed text-[#334155]">
          <div className="glass-panel-light rounded-3xl p-8 sm:p-10 space-y-5">
            {isPrivacy ? (
              <>
                <h2 className="text-2xl font-bold text-[#0C2E73]">Data Protection & Privacy</h2>
                <p>
                  This frontend application is designed for Breach Repairers Christ Kingdom Network Inc. (CAC Reg. No. {MINISTRY_IDENTITY.cacRegNumber}). In its current frontend-only stage, no personal information entered into forms is stored in a live remote database.
                </p>
                <p>
                  The complete, legally reviewed Privacy Policy governing future member registration, enquiries, testimony submissions, and server-side processing will be published here once approved by the Board of Trustees and legal counsel.
                </p>
              </>
            ) : (
              <>
                <h2 className="text-2xl font-bold text-[#0C2E73]">Terms of Use</h2>
                <p>
                  All ministry names, doctrines, official logo symbolism, family song lyrics, registration documents, photographs, quotes, and broadcasts displayed on {MINISTRY_IDENTITY.domain} belong to {MINISTRY_IDENTITY.fullName}.
                </p>
                <p>
                  The full Terms and Conditions document will be published here upon formal approval by the Board of Trustees.
                </p>
              </>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
