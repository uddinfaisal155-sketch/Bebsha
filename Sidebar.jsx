import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import * as LucideIcons from 'lucide-react';
import { useGlobal } from '../../context/GlobalContext';
import { getActiveNavigation } from '../../constants/navigation';

/**
 * Sidebar Component
 * High-end glassmorphic sidebar with tooltips and smooth transitions
 */

const Sidebar = () => {
  const { uiState, toggleSidebar, updateUiState } = useGlobal();
  const [hoveredItem, setHoveredItem] = useState(null);
  const navigationSections = getActiveNavigation();

  const sidebarVariants = {
    open: {
      width: '280px',
      transition: {
        type: 'spring',
        stiffness: 300,
        damping: 30,
      },
    },
    collapsed: {
      width: '80px',
      transition: {
        type: 'spring',
        stiffness: 300,
        damping: 30,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: (i) => ({
      opacity: 1,
      x: 0,
      transition: {
        delay: i * 0.05,
        duration: 0.3,
      },
    }),
  };

  return (
    <motion.aside
      variants={sidebarVariants}
      animate={uiState.sidebarOpen ? 'open' : 'collapsed'}
      className="glass-sidebar relative z-30 flex h-screen flex-col overflow-hidden"
    >
      {/* Logo & Brand */}
      <div className="flex h-20 items-center justify-between px-6 border-b border-primary-500/20">
        <motion.div
          className="flex items-center gap-3"
          animate={{ opacity: uiState.sidebarOpen ? 1 : 0 }}
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-lg gradient-primary shadow-neon-primary">
            <LucideIcons.Store className="h-6 w-6 text-white" />
          </div>
          <AnimatePresence>
            {uiState.sidebarOpen && (
              <motion.div
                initial={{ opacity: 0, width: 0 }}
                animate={{ opacity: 1, width: 'auto' }}
                exit={{ opacity: 0, width: 0 }}
                className="overflow-hidden"
              >
                <h1 className="neon-text text-2xl font-bold tracking-wider">
                  BEBSHA
                </h1>
                <p className="font-opensans text-xs text-gray-400">
                  Enterprise SaaS
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Toggle Button */}
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={toggleSidebar}
          className="flex h-8 w-8 items-center justify-center rounded-lg glass-panel hover:bg-primary-500/20 transition-colors"
        >
          <LucideIcons.ChevronsLeft
            className={`h-5 w-5 text-primary-400 transition-transform duration-300 ${
              !uiState.sidebarOpen ? 'rotate-180' : ''
            }`}
          />
        </motion.button>
      </div>

      {/* Navigation Sections */}
      <nav className="flex-1 overflow-y-auto py-6 px-3 space-y-8">
        {navigationSections.map((section, sectionIndex) => (
          <motion.div
            key={section.id}
            initial="hidden"
            animate="visible"
            variants={{
              visible: {
                transition: {
                  staggerChildren: 0.05,
                },
              },
            }}
          >
            {/* Section Title */}
            <AnimatePresence>
              {uiState.sidebarOpen && (
                <motion.h3
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="mb-3 px-3 font-poppins text-xs font-semibold uppercase tracking-wider text-gray-500"
                >
                  {section.title}
                </motion.h3>
              )}
            </AnimatePresence>

            {/* Navigation Items */}
            <div className="space-y-1">
              {section.items.map((item, itemIndex) => {
                const Icon = LucideIcons[item.icon] || LucideIcons.Circle;
                const isActive = uiState.activeSection === item.id;

                return (
                  <motion.div
                    key={item.id}
                    custom={itemIndex}
                    variants={itemVariants}
                    className="relative"
                    onMouseEnter={() => setHoveredItem(item.id)}
                    onMouseLeave={() => setHoveredItem(null)}
                  >
                    <NavLink
                      to={item.path}
                      onClick={() => updateUiState({ 
                        activeSection: item.id,
                        pageTitle: item.label,
                      })}
                      className={({ isActive: isLinkActive }) =>
                        `relative flex items-center gap-3 rounded-xl px-3 py-3 transition-all duration-300 ${
                          isLinkActive || isActive
                            ? 'glass-card text-white shadow-glow-md'
                            : 'text-gray-400 hover:glass-panel hover:text-white'
                        }`
                      }
                    >
                      {/* Active Indicator */}
                      {(isActive) && (
                        <motion.div
                          layoutId="activeIndicator"
                          className="absolute left-0 top-0 h-full w-1 rounded-r-full gradient-primary"
                          initial={false}
                          transition={{
                            type: 'spring',
                            stiffness: 300,
                            damping: 30,
                          }}
                        />
                      )}

                      {/* Icon */}
                      <div className="relative">
                        <Icon className="h-5 w-5 transition-transform group-hover:scale-110" />
                        {isActive && (
                          <motion.div
                            className="absolute inset-0 rounded-full bg-primary-500/30 blur-md"
                            animate={{ scale: [1, 1.2, 1] }}
                            transition={{ duration: 2, repeat: Infinity }}
                          />
                        )}
                      </div>

                      {/* Label */}
                      <AnimatePresence>
                        {uiState.sidebarOpen && (
                          <motion.div
                            initial={{ opacity: 0, width: 0 }}
                            animate={{ opacity: 1, width: 'auto' }}
                            exit={{ opacity: 0, width: 0 }}
                            className="overflow-hidden"
                          >
                            <span className="font-poppins text-sm font-medium">
                              {item.label}
                            </span>
                          </motion.div>
                        )}
                      </AnimatePresence>

                      {/* Tooltip for Collapsed State */}
                      {!uiState.sidebarOpen && hoveredItem === item.id && (
                        <motion.div
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: -10 }}
                          className="absolute left-full ml-2 z-50 whitespace-nowrap rounded-lg glass-panel px-3 py-2 text-sm shadow-glass-lg"
                        >
                          <div className="font-poppins font-medium text-white">
                            {item.label}
                          </div>
                          {item.description && (
                            <div className="font-opensans text-xs text-gray-400">
                              {item.description}
                            </div>
                          )}
                          {/* Tooltip Arrow */}
                          <div className="absolute right-full top-1/2 -translate-y-1/2 border-4 border-transparent border-r-dark-panel" />
                        </motion.div>
                      )}
                    </NavLink>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        ))}
      </nav>

      {/* Footer - Phase Indicator */}
      <div className="border-t border-primary-500/20 p-4">
        <AnimatePresence>
          {uiState.sidebarOpen ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="glass-panel rounded-lg p-3"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-poppins text-xs font-semibold text-primary-400">
                    Phase 1 / 25
                  </p>
                  <p className="font-opensans text-xs text-gray-500">
                    Core Dashboard
                  </p>
                </div>
                <div className="flex h-10 w-10 items-center justify-center rounded-full gradient-primary">
                  <span className="font-roboto text-sm font-bold text-white">
                    4%
                  </span>
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex justify-center"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-full gradient-primary">
                <span className="font-roboto text-xs font-bold text-white">
                  1
                </span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.aside>
  );
};

export default Sidebar;
