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
      <div className="rv liquid-glass grid grid-cols-1 gap-5 rounded-3xl p-3.5 sm:p-4 lg:grid-cols-[0.9fr_1.3fr]">
        <div className="rounded-2xl border border-[#cfe3f0]/80 bg-gradient-to-br from-[#e4f3fb]/85 to-[#ecf9f8]/80 p-6 sm:p-8 dark:border-[#1e4a73] dark:from-[#082d4d]/85 dark:to-[#06223b]/85">
          <h3 className="font-display mb-3 text-[clamp(1.65rem,3.6vw,2.5rem)] leading-[1.12] font-bold text-[#0f2942] dark:text-[#ebf8ff]">
            Take the next step
          </h3>
          <p className="mb-3 text-[0.94rem] leading-relaxed text-[#4b6982] dark:text-[#cbe7f7]">
            Complete the event-specific online form directly on our website. The registration
            fee is <strong className="text-[#0f2942] dark:text-white">NPR 2,000</strong> —
            payable via Cash / on-site or the Bank QR displayed inside the form.
          </p>
          <p className="text-[0.91rem] text-[#4b6982] dark:text-[#cbe7f7]">
            Registration status:{' '}
            <span className="font-semibold text-[#0e8599] dark:text-[#5eead4]">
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
                className={`flex flex-col items-stretch justify-between gap-4 px-3 py-5 transition-colors hover:bg-white/55 sm:flex-row sm:items-center sm:px-6 sm:py-5 dark:hover:bg-[#0b3152]/55 ${
                  idx < tracks.length - 1
                    ? 'border-b border-[#cfe3f0]/75 dark:border-[#1c4b75]/75'
                    : 'rounded-b-2xl'
                } ${isSelected ? 'bg-[#e0f2fe]/60 dark:bg-[#0c3559]/60' : ''}`}
              >
                <div>
                  <h4 className="font-display text-[1.06rem] font-bold text-[#0f2942] sm:text-[1.12rem] dark:text-[#ebf8ff]">
                    {track.title}
                  </h4>
                  <p className="mt-1 text-[0.86rem] text-[#4b6982] dark:text-[#89b4cf]">
                    {track.description}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onRegister(track.id)}
                  className="btn-primary h-11 shrink-0 cursor-pointer rounded-full px-6 text-sm font-bold text-white"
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
