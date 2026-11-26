import CertificateVerifier from '@/components/CertificateVerifier';
import PageHero from '@/components/PageHero';
import { CATEGORY_THEME } from '@/data/site';

export default function CertificatePage() {
  return (
    <div className="overflow-hidden">
      {/* Hero - Clean & Focused */}
      <PageHero
        eyebrow="Certificate verification"
        title="Verify"
        highlight="Your Certificate"
        intro="Authenticity and excellence guaranteed. Enter your unique certificate ID below to verify your Cambridge Academy of English credentials."
        crumbs={[{ label: "Verify Your Certificate" }]}
        theme={CATEGORY_THEME["english-adults"]}
      />

      {/* Verification Form */}
      <section className="py-24 relative -mt-8 md:-mt-20 z-30">
        <div className="container-custom max-w-3xl">
          <div className="glass-card bg-white p-6 md:p-14 shadow-2xl fade-in-up stagger-1">
            <div className="text-center mb-10">
              <div className="w-16 h-16 bg-accent/10 text-accent rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h2 className="text-3xl font-extrabold text-primary mb-2">Certificate Verification</h2>
              <p className="text-slate-500">Ensure the validity of your awarded certificate in our institutional database</p>
            </div>
            
            <CertificateVerifier />
            
            <div className="mt-8 pt-8 border-t border-slate-100 text-center">
              <p className="text-sm text-slate-500">
                Facing issues? Contact support at <a href="mailto:info@cambridgeacademyofenglish.com" className="text-primary font-bold hover:text-accent break-all">info@cambridgeacademyofenglish.com</a>
              </p>
            </div>

            {/* Authentic Diploma Sample Showcase */}
            <div className="mt-10 pt-8 border-t border-slate-200 text-left">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#c9a45c] bg-[#141c49] px-3 py-1 rounded-full text-white inline-block mb-3">
                Institutional Authenticity
              </span>
              <h3 className="text-lg font-bold text-[#141c49] mb-2">
                Official Cambridge Academy of English Diploma Sample
              </h3>
              <p className="text-xs text-slate-500 mb-4 leading-relaxed">
                Authentic diplomas issued by Cambridge Academy of English feature unique serial registration numbers, institutional seal, and CEFR-aligned performance grading.
              </p>
              <div className="rounded-xl overflow-hidden border border-slate-200 shadow-sm bg-white">
                <img
                  src="/images/certificates_11.jpg"
                  alt="Official Diploma in English Language Teaching Sample - Cambridge Academy of English"
                  className="w-full h-auto object-contain"
                />
              </div>
              <p className="text-[11px] text-slate-400 mt-2 italic text-center">
                Sample Diploma in English Language Teaching awarded upon formal program completion.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}


