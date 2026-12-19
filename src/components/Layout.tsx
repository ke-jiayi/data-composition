import { useState, useEffect, useRef } from 'react';
import type { ReactNode } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Header } from './Header';
import { sqlCases } from '../data/sqlCases';

const navLinks = [
  { to: '/home', label: '报告目录' },
  { to: '/projects', label: '数据集' },
  { to: '/comparison', label: '对比分析' },
  ...(sqlCases.length > 0 ? [{ to: '/sql', label: 'SQL 查询实战' }] : []),
  { to: '/about', label: '关于' },
];

interface LayoutProps {
  children: ReactNode;
}

export function Layout({ children }: LayoutProps) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const sidebarRef = useRef<HTMLDivElement>(null);
  const location = useLocation();
  const isActive = (path: string) => location.pathname === path;

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Element | null;
      if (target?.closest('[data-nav-toggle]')) return;
      if (sidebarRef.current && !sidebarRef.current.contains(event.target as Node)) {
        setIsSidebarOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleNavClick = () => {
    setIsSidebarOpen(false);
  };

  return (
    <div className="min-h-screen bg-bg overflow-x-clip">
      {/* Header */}
      <Header onToggleSidebar={() => setIsSidebarOpen(prev => !prev)} />

      {/* Sidebar */}
      <aside
        ref={sidebarRef}
        className={`fixed left-0 top-20 bottom-0 w-[240px] bg-bg/95 border-r border-border z-30 transform transition-transform duration-300 ease-in-out ${
          isSidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <nav className="py-6">
          <ul className="space-y-2 px-4">
            {navLinks.map((link) => (
              <li key={link.to}>
                <Link
                  to={link.to}
                  onClick={handleNavClick}
                  className={`block px-4 py-3.5 rounded-[2px] text-xl transition-colors border-l-2 ${
                    isActive(link.to)
                      ? 'border-accent bg-accent-soft text-accent'
                      : 'border-transparent text-text-secondary hover:text-text hover:bg-surface'
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </aside>

      {/* Main Content */}
      <main className={`pt-[80px] min-h-screen transition-all duration-300 ease-in-out ${isSidebarOpen ? 'ml-[240px]' : ''}`}>
        <div className="p-2 md:p-3">{children}</div>
      </main>
    </div>
  );
}
