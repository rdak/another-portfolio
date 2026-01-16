import { Outlet, Link, useLocation } from 'react-router-dom';
import { useTheme } from '../contexts/ThemeContext';

const navItems = [
  { label: 'Home', path: '/', icon: '🏠' },
  { label: 'About', path: '/about', icon: '👤' },
  { label: 'Contact', path: '/contact', icon: '✉️' },
];

const MainLayout = () => {
  const location = useLocation();
  const { theme, toggleTheme } = useTheme();
  const isActivePath = (path: string) => location.pathname === path;

  const isDark = theme === 'dark';

  console.log(isDark);

  return (
    <div className='min-h-screen bg-white dark:bg-gray-900'>
      {/* Desktop Sidebar - hidden on mobile */}
      <aside className='hidden md:flex flex-col w-64 fixed left-0 h-screen border-r bg-white  dark:bg-gray-800 dark:border-gray-700'>
        {/* Logo Section */}
        <div
          className='p-6 border-b flex justify-between items-center
          dark:border-gray-700'
        >
          <Link to='/' className='text-2xl font-bold text-primary'>
            Portfolio
          </Link>
          <button
            onClick={toggleTheme}
            className='p-2 rounded-lg dark:hover:bg-gray-700 hover:bg-gray-100'
          >
            {isDark ? (
              <span className='text-yellow-500'>🌞</span>
            ) : (
              <span className='text-gray-500'>🌙</span>
            )}
          </button>
        </div>

        {/* Navigation Links */}
        <nav className='flex-1 pt-6'>
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center px-6 py-3 transition-colors
                ${
                  isActivePath(item.path)
                    ? 'text-primary bg-blue-50 dark:bg-blue-900/30 border-r-4 border-primary'
                    : 'dark:text-gray-300 dark:hover:bg-gray-700 text-gray-600 hover:bg-gray-50'
                }`}
            >
              <span className='mr-3'>{item.icon}</span>
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Footer Section */}
        <div className='p-6 border-t dark:border-gray-700'>
          <p className='text-sm text-gray-500 dark:text-gray-400'>
            &copy; {new Date().getFullYear()} Portfolio
          </p>
        </div>
      </aside>

      {/* Mobile Header - hidden on desktop */}
      <header className='md:hidden fixed w-full top-0 z-50 border-b dark:bg-gray-800 dark:border-gray-700 bg-white'>
        <div className='px-4 py-4 flex flex-col gap-4'>
          {/* Logo and Theme Toggle */}
          <div className='flex justify-between items-center'>
            <Link to='/' className='text-2xl font-bold text-primary'>
              Portfolio
            </Link>
            <button onClick={toggleTheme} className='p-2 rounded-lg dark:hover:bg-gray-700'>
              {isDark ? (
                <span className='text-yellow-500'>🌞</span>
              ) : (
                <span className='text-gray-500'>🌙</span>
              )}
            </button>
          </div>

          {/* Mobile Navigation - Always visible */}
          <nav className='flex gap-4 overflow-x-auto pb-2'>
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center whitespace-nowrap px-3 py-2 rounded-full text-sm
                  ${
                    isActivePath(item.path)
                      ? 'bg-primary text-white'
                      : 'text-gray-600 bg-amber-950 hover:bg-gray-200 dark:text-gray-300 dark:bg-gray-700 dark:hover:bg-gray-600'
                  }`}
              >
                <span className='mr-2'>{item.icon}</span>
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className='flex-1 md:ml-64'>
        <div className='md:p-8 p-4 mt-28 md:mt-0 dark:text-gray-100'>
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default MainLayout;
