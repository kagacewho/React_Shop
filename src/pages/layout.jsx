import { Outlet } from 'react-router-dom';
import Navigation from '../components/navigation';

function Layout({ isAuthenticated, cartLength }) {
  return (
    <div className="w-full h-screen flex flex-col">
      <div className="w-full">
        <Navigation isAuthenticated={isAuthenticated} cartLength={cartLength} />
      </div>
      <div className="overflow-auto h-full">
        <Outlet />
      </div>
    </div>
  );
}

export default Layout;