import { useState, useEffect } from 'react';
import type { Tab } from '../types';

interface NavigationProps {
  activeTab: Tab;
  onTabChange: (tab: Tab) => void;
  isSidebarOpen: boolean;
  onSidebarToggle: () => void;
}

const navItems: { id: Tab; label: string; icon: React.ReactNode }[] = [
  {
    id: 'today',
    label: 'Today',
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 21V6m0 9c-5 0-7-3-7-7 4 0 7 2 7 7Zm0-4c5 0 7-3 7-7-4 0-7 2-7 7Z" />
      </svg>
    )
  },
  {
    id: 'branches',
    label: 'Branches',
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 21V11m0 4L6 9m6 3 6-5M6 9l-2-4m2 4 4-1m8 1 2-4m-2 4-4-1" />
      </svg>
    )
  },
  {
    id: 'situations',
    label: 'Situations',
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="12" r="9" />
        <path d="m15.5 8.5-2.4 5-4.6 2 2.3-5z" />
      </svg>
    )
  },
  {
    id: 'notebook',
    label: 'Notebook',
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v17H6.5A2.5 2.5 0 0 1 4 17.5zM4 6h13m-9 3h8m-8 4h8m-8 4h6" />
      </svg>
    )
  }
];

export const Navigation = ({ activeTab, onTabChange, isSidebarOpen, onSidebarToggle }: NavigationProps) => {
  const [navIndicatorPos, setNavIndicatorPos] = useState(0);

  useEffect(() => {
    const updateIndicator = () => {
      const navBar = document.getElementById('navBar');
      if (!navBar) return;
      const activeBtn = navBar.querySelector('.nav-item.active');
      if (activeBtn) {
        const rect = activeBtn.getBoundingClientRect();
        const parentRect = navBar.getBoundingClientRect();
        setNavIndicatorPos(rect.left - parentRect.left);
      }
    };
    updateIndicator();
    window.addEventListener('resize', updateIndicator);
    return () => window.removeEventListener('resize', updateIndicator);
  }, [activeTab]);

  const handleKeyDown = (e: React.KeyboardEvent, index: number) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft' || e.key === 'Home' || e.key === 'End') {
      e.preventDefault();
      let newIndex = index;
      if (e.key === 'ArrowRight') newIndex = (index + 1) % navItems.length;
      if (e.key === 'ArrowLeft') newIndex = (index - 1 + navItems.length) % navItems.length;
      if (e.key === 'Home') newIndex = 0;
      if (e.key === 'End') newIndex = navItems.length - 1;
      onTabChange(navItems[newIndex].id);
    }
  };

  return (
    <>
      <nav className="sidebar" id="sidebar" role="navigation" aria-label="Main navigation" style={{ display: isSidebarOpen ? 'flex' : 'none' }}>
        <div className="sidebar-nav">
          {navItems.map((item) => (
            <button
              key={item.id}
              className={`sidebar-item ${activeTab === item.id ? 'active' : ''}`}
              data-tab={item.id}
              onClick={() => onTabChange(item.id)}
              type="button"
            >
              <span className="sidebar-icon">{item.icon}</span>
              <span>{item.label}</span>
            </button>
          ))}
        </div>
      </nav>
      <div className={`sidebar-overlay ${isSidebarOpen ? 'active' : ''}`} id="sidebarOverlay" onClick={onSidebarToggle} aria-hidden="true" />

      <nav className="nav-bar" id="navBar" role="tablist" aria-label="Main sections">
        <span className="nav-indicator" id="navIndicator" aria-hidden="true" style={{ transform: `translateX(${navIndicatorPos}px)` }} />
        {navItems.map((item, index) => (
          <button
            key={item.id}
            className={`nav-item ${activeTab === item.id ? 'active' : ''}`}
            id={`${item.id}-tab`}
            role="tab"
            aria-controls={`tab-${item.id}`}
            aria-selected={activeTab === item.id}
            data-tab={item.id}
            onClick={() => onTabChange(item.id)}
            type="button"
            onKeyDown={(e) => handleKeyDown(e, index)}
            aria-current={activeTab === item.id ? 'page' : undefined}
          >
            <span className="nav-icon">{item.icon}</span>
            <span>{item.label}</span>
          </button>
        ))}
      </nav>
    </>
  );
};