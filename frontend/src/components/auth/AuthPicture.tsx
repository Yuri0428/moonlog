import { Sun } from 'lucide-react';
import CycleRing from '../CycleRing';
import Logo from '../Logo';

const PHASES = [
  { from: 1, to: 5, color: '#c4506a' },
  { from: 6, to: 9, color: '#f3c3a4' },
  { from: 10, to: 16, color: '#8d7cc0' },
  { from: 17, to: 28, color: '#e9d8e2' },
];

const card = 'absolute rounded-[22px] bg-white shadow-card';

/** The illustration beside the sign-in form. The cards are examples, not real data. */
export default function AuthPicture() {
  return (
    <div className="dawn-sky relative flex flex-col overflow-hidden rounded-b-[32px] p-6 sm:p-9 lg:rounded-[32px]">
      <Logo />

      {/* Phones: just the moon, rising from the corner */}
      <div
        className="moon absolute -right-10 -bottom-20 h-52 w-52 shadow-[0_0_0_24px_rgb(255_255_255/0.17),0_0_0_52px_rgb(255_255_255/0.11)] lg:hidden"
        aria-hidden="true"
      />

      <div className="hidden flex-1 items-center justify-center py-8 lg:flex" aria-hidden="true">
        <div className="relative h-[440px] w-[570px] origin-center lg:max-xl:scale-[0.78]">
          <div className="moon absolute top-0 left-[65px] h-[440px] w-[440px] shadow-[0_40px_90px_-20px_rgb(170_70_90/0.45),0_0_0_44px_rgb(255_255_255/0.17),0_0_0_96px_rgb(255_255_255/0.11)]" />

          <div className={`${card} top-11 left-0 px-5 py-4`}>
            <p className="font-bold">December</p>
            <div className="mt-3 flex gap-2 text-sm font-semibold">
              {[14, 15, 16, 17, 18, 19].map(day => (
                <span
                  key={day}
                  className={`grid h-[30px] w-[26px] place-items-center rounded-[9px] ${day > 14 ? 'bg-rose text-white' : ''}`}
                >
                  {day}
                </span>
              ))}
            </div>
          </div>

          <div className={`${card} top-[150px] right-0 p-5 text-center`}>
            <CycleRing phases={PHASES} cycleLength={28} day={14} size={168} thickness={15}>
              <span className="text-muted">Day</span>
              <span className="text-4xl leading-none font-bold tracking-tighter">14</span>
            </CycleRing>
            <p className="mt-2 font-bold">Fertile window</p>
          </div>

          <div className={`${card} bottom-5 left-9 flex items-center gap-3.5 py-3.5 pr-5 pl-3.5`}>
            <span className="grid h-11 w-11 place-items-center rounded-[13px] bg-[#fdebe1] text-[#b3532e]">
              <Sun size={22} />
            </span>
            <div>
              <p className="font-bold">Feeling calm</p>
              <p className="text-sm text-muted">Logged this morning</p>
            </div>
          </div>
        </div>
      </div>

      <p className="relative mt-10 max-w-52 text-2xl leading-tight font-semibold tracking-tight sm:max-w-none lg:mt-0 lg:text-[32px]">
        Your cycle, in a clearer light
      </p>
    </div>
  );
}
