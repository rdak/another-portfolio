import { Outlet, Link, useLocation } from 'react-router-dom';
import { useTheme } from '../contexts/ThemeContext';

const navItems = [
  { label: 'Home', path: '/', icon: '🏠' },
  { label: 'About', path: '/about', icon: '👤' },
  { label: 'Contact', path: '/contact', icon: '✉️' },
];

interface INavigationItemProps {
  path: string;
  icon: string;
  label: string;
}

const NavigationItem: React.FC<INavigationItemProps> = ({ icon, label, path }) => {
  const location = useLocation();
  const { theme } = useTheme();
  const isActivePath = (path: string) => location.pathname === path;

  const isDark = theme === 'dark';

  return (
    <Link
      // key={item.path}
      to={path}
      className={`flex items-center whitespace-nowrap px-3 py-2 rounded-full text-sm
          ${
            isActivePath(path)
              ? 'bg-primary text-white dark:bg-amber-50 dark:text-amber-600'
              : isDark
                ? 'text-gray-300 bg-gray-700 hover:bg-gray-600'
                : 'dark:text-gray-600 dark:bg-gray-100 dark:hover:bg-gray-200'
          }`}
    >
      <span className='mr-2'>{icon}</span>
      {label}
    </Link>
  );
};

export default NavigationItem;
