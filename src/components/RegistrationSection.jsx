/**
 * Registration call-to-action section ("Take the next step").
 * Lists fee and review status on the left, and track-specific registration rows
 * for Project Exhibition, Idea-verse 2026, and Robotics on the right.
 */
export default function RegistrationSection({ onRegister, activeCompetition }) {
  const tracks = [
    {
      id: 'exhibition',
      title: 'Project Exhibition & Model Making Competition',
      description: 'Register a project, prototype or physical model under one competition.',
    },
    {
      id: 'hackathon',
      title: 'Idea-verse 2026',
      description: 'Submit your team’s idea for the national ideathon pitch.',
    },
    {
      id: 'robotics',
      title: 'Robotics',
      description: 'Register an autonomous, combat/sumo, or rover robotics build.',
    },
  ];

  return (
    <section id="register" className="mx-auto max-w-[1200px] px-[5vw] py-10 sm:py-14">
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
          {tracks.map((track, idx) => {
            const isSelected = activeCompetition === track.id;
            return (
              <div
                key={track.id}
                className={`flex flex-col items-stretch justify-between gap-4 px-3 py-5 transition-colors hover:bg-[#f5f9fb] sm:flex-row sm:items-center sm:px-6 sm:py-5 dark:hover:bg-[#3b82ff]/10 ${
                  idx < tracks.length - 1
                    ? 'border-b border-[#e7edf2] dark:border-[#1f3463]'
                    : 'rounded-b-2xl'
                } ${isSelected ? 'bg-[#f4f8fb] dark:bg-[#3b82ff]/12' : ''}`}
              >
                <div>
                  <h4 className="font-display text-[1.06rem] font-bold text-[#203d5c] sm:text-[1.12rem] dark:text-[#eef4ff]">
                    {track.title}
                  </h4>
                  <p className="mt-1 text-[0.86rem] text-[#5d6e83] dark:text-[#93a7cf]">
                    {track.description}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onRegister(track.id)}
                  className="btn-primary min-h-[44px] shrink-0 cursor-pointer rounded-full px-6 py-2.5 text-[0.9rem] font-bold text-white"
                >
                  {isSelected ? 'Selected track' : 'Select track'}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
