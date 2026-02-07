import React from 'react';
import { Outlet, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import * as LucideIcons from 'lucide-react';
import { AuthProvider } from '../context/AuthContext';

/**
 * AuthLayout Component
 * Split-screen authentication layout
 * Left: Branding area with 3D elements
 * Right: Form container with <Outlet />
 * Phase 7: Authentication & Security UI
 */

const AuthLayout = () => {
  return (
    <AuthProvider>
      <div className="flex min-h-screen">
      {/* Left Side - Branding Area (50%) */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden bg-gradient-to-br from-[#1a1a2e] via-[#0f0f23] to-black">
        {/* Animated Background Pattern */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-0 left-0 w-96 h-96 bg-primary-500 rounded-full filter blur-3xl animate-pulse" />
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent-500 rounded-full filter blur-3xl animate-pulse delay-1000" />
        </div>

        {/* Grid Pattern Overlay */}
        <div className="absolute inset-0 bg-grid-pattern opacity-10" />

        {/* Content */}
        <div className="relative z-10 flex flex-col justify-between w-full p-12">
          {/* Logo & Branding */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <Link to="/" className="flex items-center gap-3 group">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-primary-500 to-accent-500 shadow-lg shadow-primary-500/50 group-hover:shadow-xl group-hover:shadow-primary-500/70 transition-all duration-300">
                <LucideIcons.Store className="h-7 w-7 text-white" />
              </div>
              <div>
                <h1 className="font-anton text-3xl tracking-wide text-white">
                  BEBSHA
                </h1>
                <p className="font-opensans text-xs text-gray-400">
                  Enterprise SaaS Platform
                </p>
              </div>
            </Link>
          </motion.div>

          {/* Center Content - Glass Card with Testimonial */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex-1 flex items-center justify-center"
          >
            <div className="glass-card rounded-2xl p-8 max-w-lg backdrop-blur-xl border border-white/10">
              <div className="mb-6">
                <div className="flex items-center gap-2 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <LucideIcons.Star
                      key={i}
                      className="h-5 w-5 fill-yellow-400 text-yellow-400"
                    />
                  ))}
                </div>
                <blockquote className="font-opensans text-lg text-gray-200 mb-6">
                  "BEBSHA transformed our business operations. The analytics are incredible,
                  and the POS system is lightning-fast. Best investment we've made!"
                </blockquote>
                <div className="flex items-center gap-4">
                  <img
                    src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop"
                    alt="Customer"
                    className="h-12 w-12 rounded-full object-cover ring-2 ring-primary-500/50"
                  />
                  <div>
                    <p className="font-poppins text-sm font-semibold text-white">
                      Michael Chen
                    </p>
                    <p className="font-opensans text-xs text-gray-400">
                      CEO, Premium Retail Co.
                    </p>
                  </div>
                </div>
              </div>

              {/* Abstract 3D Shape */}
              <div className="relative h-48 mt-8">
                <motion.div
                  animate={{
                    rotateY: [0, 360],
                  }}
                  transition={{
                    duration: 20,
                    repeat: Infinity,
                    ease: 'linear',
                  }}
                  className="absolute inset-0 flex items-center justify-center"
                >
                  <div className="relative">
                    <div className="absolute inset-0 bg-gradient-to-r from-primary-500 to-accent-500 rounded-3xl opacity-20 blur-2xl" />
                    <div className="relative w-32 h-32 bg-gradient-to-br from-primary-500/30 to-accent-500/30 rounded-3xl backdrop-blur-xl border border-white/20 shadow-2xl" />
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.div>

          {/* Bottom - Slogan */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-center"
          >
            <h2 className="font-anton text-4xl tracking-wide text-white mb-2 neon-text">
              MANAGE YOUR EMPIRE
            </h2>
            <p className="font-opensans text-gray-400">
              Complete business management solution for modern entrepreneurs
            </p>
          </motion.div>
        </div>
      </div>

      {/* Right Side - Form Container (50%) */}
      <div className="w-full lg:w-1/2 flex items-center justify-center bg-gradient-to-br from-dark-bg via-dark-panel to-dark-card p-8">
        <div className="w-full max-w-md">
          <Outlet />
        </div>
      </div>
    </div>
    </AuthProvider>
  );
};

export default AuthLayout;
