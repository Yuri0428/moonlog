import { useAuth } from '../context/AuthContext';

const today = new Intl.DateTimeFormat('en-GB', { weekday: 'long', day: 'numeric', month: 'long' });

export default function Dashboard() {
  const { user } = useAuth();

  return (
    <>
      <h1 className="text-[28px] leading-tight font-bold break-words">Welcome, {user?.name.split(' ')[0]}</h1>
      <p className="mt-1 text-muted">{today.format(new Date())}</p>

      <section className="mt-6 flex flex-col items-center gap-8 rounded-[22px] bg-linear-120 from-white from-30% via-[#fdeee9] via-70% to-[#f3ebfb] p-8 text-center shadow-card sm:flex-row sm:gap-12 sm:p-12 sm:text-left">
        <div
          className="moon h-40 w-40 shrink-0 shadow-[0_24px_50px_-16px_rgb(170_70_90/0.45)] sm:h-52 sm:w-52"
          aria-hidden="true"
        />
        <div className="min-w-0">
          <h2 className="text-2xl font-bold sm:text-[27px]">Your account is ready</h2>
          <p className="mt-2 max-w-prose text-muted">
            This is where your cycle will appear once period logging is added.
          </p>
          <p className="mt-5 text-sm break-words text-muted">Signed in as {user?.email}</p>
        </div>
      </section>
    </>
  );
}
