/**
 * Registration call-to-action section ("Take the next step").
 * Lists fee and review status on the left, and track-specific registration rows
 * that launch the native RegistrationModal on the right.
 */
export default function RegistrationSection({ onRegister }) {
  return (
    <section id="register" className="mx-auto max-w-[1200px] px-[5vw] py-14 sm:py-20">
      <div className="rv grid grid-cols-1 gap-5 rounded-3xl border border-[#e0e7ef] bg-white p-3.5 shadow-[0_8px_28px_rgba(24,49,78,0.045)] sm:p-4 lg:grid-cols-[0.9fr_1.3fr] dark:border-[#1f3463] dark:bg-[#08122e]/85 dark:shadow-[0_14px_42px_rgba(0,0,0,0.45)]">
        <div className="rounded-2xl border border-[#e1e9ef] bg-gradient-to-br from-[#edf4f8] to-[#f6f9fb] p-6 sm:p-8 dark:border-[#264278] dark:from-[#3b82ff]/25 dark:to-[#3b82ff]/5">
          <h3 className="font-display mb-3 text-[clamp(1.65rem,3.6vw,2.5rem)] leading-[1.12] font-bold text-[#193b5d] dark:text-[#eef4ff]">
            Take the next step
          </h3>
          <p className="mb-3 text-[0.94rem] leading-relaxed text-[#53677f] dark:text-[#c9dbff]">
            Complete the event-specific online form directly on our website. The registration
            fee is <strong className="text-[#203d5c] dark:text-white">NPR 2,000</strong>; payment
            and QR instructions will be published shortly.
          </p>
          <p className="text-[0.91rem] text-[#53677f] dark:text-[#c9dbff]">
            Registration status:{' '}
            <span className="font-semibold text-[#16877f] dark:text-[#38e1ff]">
              Submissions accepted for committee review
            </span>
          </p>
        </div>

        <div className="flex flex-col justify-center">
          <div className="flex flex-col items-stretch justify-between gap-4 border-b border-[#e7edf2] px-3 py-5 transition-colors hover:bg-[#f5f9fb] sm:flex-row sm:items-center sm:px-6 sm:py-6 dark:border-[#1f3463] dark:hover:bg-[#3b82ff]/10">
            <div>
              <h4 className="font-display text-[1.1rem] font-bold text-[#203d5c] sm:text-[1.15rem] dark:text-[#eef4ff]">
                Project Exhibition &amp; Model Making Competition
              </h4>
              <p className="mt-1 text-[0.88rem] text-[#5d6e83] dark:text-[#93a7cf]">
                Register a project, prototype or physical model under one competition.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onRegister('exhibition')}
              className="btn-primary min-h-[46px] shrink-0 cursor-pointer rounded-full px-6 py-3 text-[0.92rem] font-bold text-white"
            >
              Register now
            </button>
          </div>

          <div className="flex flex-col items-stretch justify-between gap-4 rounded-b-2xl px-3 py-5 transition-colors hover:bg-[#f5f9fb] sm:flex-row sm:items-center sm:px-6 sm:py-6 dark:hover:bg-[#3b82ff]/10">
            <div>
              <h4 className="font-display text-[1.1rem] font-bold text-[#203d5c] sm:text-[1.15rem] dark:text-[#eef4ff]">
                Idea-verse 2026
              </h4>
              <p className="mt-1 text-[0.88rem] text-[#5d6e83] dark:text-[#93a7cf]">
                Submit your team’s idea for the ideathon.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onRegister('hackathon')}
              className="btn-primary min-h-[46px] shrink-0 cursor-pointer rounded-full px-6 py-3 text-[0.92rem] font-bold text-white"
            >
              Register now
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
