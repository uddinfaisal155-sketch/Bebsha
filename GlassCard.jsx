import React from 'react';
import { motion } from 'framer-motion';
import PropTypes from 'prop-types';

/**
 * GlassCard Component
 * Highly reusable glassmorphic card component for all future phases
 * Supports multiple variants, animations, and customization
 */

const GlassCard = ({
  children,
  className = '',
  variant = 'default',
  hover = true,
  glow = false,
  neon = false,
  gradient = null,
  onClick,
  padding = true,
  animate = true,
  ...props
}) => {
  // Variant styles
  const variants = {
    default: 'glass-card',
    panel: 'glass-panel',
    frosted: 'frosted-glass',
    solid: 'bg-dark-card border border-dark-border',
  };

  // Gradient styles
  const gradients = {
    primary: 'gradient-primary',
    accent: 'gradient-accent',
    dark: 'gradient-dark',
  };

  // Build className
  const baseClasses = variants[variant] || variants.default;
  const hoverClasses = hover ? 'hover:shadow-glow-md hover:-translate-y-1' : '';
  const glowClasses = glow ? 'shadow-glow-md' : '';
  const neonClasses = neon ? 'neon-border' : '';
  const gradientClasses = gradient ? gradients[gradient] : '';
  const paddingClasses = padding ? 'p-6' : '';
  const interactiveClasses = onClick ? 'cursor-pointer' : '';

  const combinedClasses = `
    ${baseClasses}
    ${hoverClasses}
    ${glowClasses}
    ${neonClasses}
    ${gradientClasses}
    ${paddingClasses}
    ${interactiveClasses}
    ${className}
    transition-all duration-300
  `.trim().replace(/\s+/g, ' ');

  // Animation variants
  const cardVariants = {
    hidden: { 
      opacity: 0, 
      y: 20,
      scale: 0.95,
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.5,
        ease: [0.4, 0, 0.2, 1],
      },
    },
    hover: {
      y: -4,
      scale: 1.02,
      transition: {
        duration: 0.2,
      },
    },
    tap: {
      scale: 0.98,
    },
  };

  // Conditionally render with or without motion
  if (animate) {
    return (
      <motion.div
        variants={cardVariants}
        initial="hidden"
        animate="visible"
        whileHover={hover ? "hover" : undefined}
        whileTap={onClick ? "tap" : undefined}
        className={combinedClasses}
        onClick={onClick}
        {...props}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <div className={combinedClasses} onClick={onClick} {...props}>
      {children}
    </div>
  );
};

GlassCard.propTypes = {
  children: PropTypes.node.isRequired,
  className: PropTypes.string,
  variant: PropTypes.oneOf(['default', 'panel', 'frosted', 'solid']),
  hover: PropTypes.bool,
  glow: PropTypes.bool,
  neon: PropTypes.bool,
  gradient: PropTypes.oneOf(['primary', 'accent', 'dark', null]),
  onClick: PropTypes.func,
  padding: PropTypes.bool,
  animate: PropTypes.bool,
};

/**
 * GlassCardHeader Component
 * Pre-styled header for glass cards
 */
export const GlassCardHeader = ({ 
  title, 
  subtitle, 
  icon: Icon,
  action,
  className = '',
}) => {
  return (
    <div className={`mb-6 ${className}`}>
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-4">
          {Icon && (
            <div className="flex h-12 w-12 items-center justify-center rounded-xl gradient-primary">
              <Icon className="h-6 w-6 text-white" />
            </div>
          )}
          <div>
            <h2 className="font-poppins text-xl font-semibold text-white">
              {title}
            </h2>
            {subtitle && (
              <p className="font-opensans text-sm text-gray-400 mt-1">
                {subtitle}
              </p>
            )}
          </div>
        </div>
        {action && <div>{action}</div>}
      </div>
    </div>
  );
};

GlassCardHeader.propTypes = {
  title: PropTypes.string.isRequired,
  subtitle: PropTypes.string,
  icon: PropTypes.elementType,
  action: PropTypes.node,
  className: PropTypes.string,
};

/**
 * GlassCardSection Component
 * Pre-styled section divider for glass cards
 */
export const GlassCardSection = ({ 
  title, 
  children,
  className = '',
}) => {
  return (
    <div className={`border-t border-white/10 pt-6 mt-6 ${className}`}>
      {title && (
        <h3 className="font-poppins text-sm font-semibold text-gray-300 mb-4 uppercase tracking-wider">
          {title}
        </h3>
      )}
      {children}
    </div>
  );
};

GlassCardSection.propTypes = {
  title: PropTypes.string,
  children: PropTypes.node.isRequired,
  className: PropTypes.string,
};

/**
 * GlassCardGrid Component
 * Responsive grid layout for glass cards
 */
export const GlassCardGrid = ({ 
  children,
  columns = 3,
  gap = 6,
  className = '',
}) => {
  const gridClasses = {
    1: 'grid-cols-1',
    2: 'grid-cols-1 md:grid-cols-2',
    3: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3',
    4: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-4',
  };

  const gapClasses = {
    2: 'gap-2',
    4: 'gap-4',
    6: 'gap-6',
    8: 'gap-8',
  };

  return (
    <div className={`grid ${gridClasses[columns]} ${gapClasses[gap]} ${className}`}>
      {children}
    </div>
  );
};

GlassCardGrid.propTypes = {
  children: PropTypes.node.isRequired,
  columns: PropTypes.oneOf([1, 2, 3, 4]),
  gap: PropTypes.oneOf([2, 4, 6, 8]),
  className: PropTypes.string,
};

export default GlassCard;
