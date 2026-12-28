import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';

export default function AppLayout() {
  return (
    <div className="dawn-page min-h-screen p-4 lg:p-7">
      <div className="mx-auto grid max-w-[1440px] gap-6 lg:grid-cols-[220px_1fr] lg:gap-7">
        <Sidebar />
        <main className="min-w-0">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
