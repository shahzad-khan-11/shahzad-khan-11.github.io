import React from 'react';
import {
  Activity,
  Bot,
  Clock,
  Code2,
  Database,
  FileSpreadsheet,
  FileText,
  Keyboard,
  Lightbulb,
  MapPin,
  MessageSquare,
  Newspaper,
  Palette,
  Presentation,
  Server,
  ShieldCheck,
  Sparkles,
  Users,
  Webhook,
} from 'lucide-react';

/**
 * Recognizable authentic brand & technology icons rendered inline.
 */
export function SkillIcon({ icon, className = 'h-5 w-5' }) {
  switch (icon) {
    case 'html5':
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <path d="M5.5 3L7.6 26.2L16 29L24.4 26.2L26.5 3H5.5Z" fill="#E34F26" />
          <path d="M16 5V26.9L22.6 24.7L24.3 5H16Z" fill="#EF652A" />
          <path d="M16 12.6H11.6L11.3 9.2H16V6H7.8L8.6 15.8H16V12.6ZM16 21.1L12.3 20.1L12.1 17.5H8.9L9.4 22.6L16 24.5V21.1Z" fill="#EBEBEB" />
          <path d="M16 12.6V15.8H20L19.6 20.1L16 21.1V24.5L22.6 22.6L23.5 12.6H16ZM16 6V9.2H23.8L24.1 6H16Z" fill="#FFF" />
        </svg>
      );
    case 'css3':
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <path d="M5.5 3L7.6 26.2L16 29L24.4 26.2L26.5 3H5.5Z" fill="#1572B6" />
          <path d="M16 5V26.9L22.6 24.7L24.3 5H16Z" fill="#33A9DC" />
          <path d="M16 12.5H11.5L11.2 9.2H16V6H7.7L8.5 15.7H16V12.5ZM16 21.2L12.3 20.2L12.1 17.5H8.9L9.3 22.7L16 24.5V21.2Z" fill="#EBEBEB" />
          <path d="M16 12.5V15.7H20L19.6 20.2L16 21.2V24.5L22.6 22.7L23.9 6H16V9.2H20.4L20.1 12.5H16Z" fill="#FFF" />
        </svg>
      );
    case 'javascript':
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <rect x="3" y="3" width="26" height="26" rx="5" fill="#F7DF1E" />
          <path d="M17.2 22.8C17.9 24 18.8 24.8 20.3 24.8C21.6 24.8 22.4 24.2 22.4 23.3C22.4 22.3 21.6 21.9 20.1 21.3L19.3 20.9C17.1 20 15.6 18.8 15.6 16.4C15.6 14.1 17.3 12.4 20 12.4C21.9 12.4 23.3 13 24.3 14.8L22 16.3C21.5 15.4 20.9 15 20 15C19.1 15 18.5 15.6 18.5 16.3C18.5 17.2 19.1 17.6 20.5 18.2L21.3 18.5C23.9 19.6 25.4 20.8 25.4 23.3C25.4 26 23.3 27.5 20.4 27.5C17.6 27.5 15.8 26.2 14.9 24.4L17.2 22.8ZM10.4 22.9C10.9 23.8 11.4 24.6 12.5 24.6C13.6 24.6 14.3 24.2 14.3 22.5V12.6H17.2V22.6C17.2 25.6 15.4 27 12.8 27C10.4 27 9 25.8 8.3 24.2L10.4 22.9Z" fill="#1E293B" />
        </svg>
      );
    case 'typescript':
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <rect x="3" y="3" width="26" height="26" rx="5" fill="#3178C6" />
          <path d="M10.8 15.4H7.2V13H17.2V15.4H13.6V25H10.8V15.4ZM17.6 23.7L19.1 21.8C19.9 22.6 20.9 23.1 22.1 23.1C23.1 23.1 23.7 22.6 23.7 21.9C23.7 21.1 23 20.8 21.5 20.2L20.5 19.8C18.6 19.1 17.6 18 17.6 16.2C17.6 14.1 19.3 12.7 21.8 12.7C23.4 12.7 24.7 13.3 25.6 14.4L24.1 16.2C23.4 15.5 22.6 15.1 21.7 15.1C20.8 15.1 20.2 15.5 20.2 16.2C20.2 16.9 20.9 17.3 22.3 17.8L23.3 18.2C25.3 18.9 26.4 20 26.4 21.8C26.4 24.1 24.6 25.5 21.9 25.5C20 25.5 18.5 24.8 17.6 23.7Z" fill="#FFF" />
        </svg>
      );
    case 'react':
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <circle cx="16" cy="16" r="2.7" fill="#61DAFB" />
          <ellipse cx="16" cy="16" rx="13" ry="5" stroke="#61DAFB" strokeWidth="1.7" fill="none" />
          <ellipse cx="16" cy="16" rx="13" ry="5" stroke="#61DAFB" strokeWidth="1.7" fill="none" transform="rotate(60 16 16)" />
          <ellipse cx="16" cy="16" rx="13" ry="5" stroke="#61DAFB" strokeWidth="1.7" fill="none" transform="rotate(120 16 16)" />
        </svg>
      );
    case 'python':
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <path d="M15.8 4C11.5 4 11.8 5.9 11.8 5.9V8.8H16V9.8H9.2C9.2 9.8 6 9.4 6 14C6 18.6 8.8 18.4 8.8 18.4H10.6V16.1C10.6 16.1 10.5 13.3 13.4 13.3H18.1C18.1 13.3 20.6 13.3 20.6 10.8V6.7C20.6 6.7 21 4 15.8 4ZM13.3 5.9C13.8 5.9 14.2 6.3 14.2 6.8C14.2 7.3 13.8 7.7 13.3 7.7C12.8 7.7 12.4 7.3 12.4 6.8C12.4 6.3 12.8 5.9 13.3 5.9Z" fill="#3776AB" />
          <path d="M16.2 28C20.5 28 20.2 26.1 20.2 26.1V23.2H16V22.2H22.8C22.8 22.2 26 22.6 26 18C26 13.4 23.2 13.6 23.2 13.6H21.4V15.9C21.4 15.9 21.5 18.7 18.6 18.7H13.9C13.9 18.7 11.4 18.7 11.4 21.2V25.3C11.4 25.3 11 28 16.2 28ZM18.7 26.1C18.2 26.1 17.8 25.7 17.8 25.2C17.8 24.7 18.2 24.3 18.7 24.3C19.2 24.3 19.6 24.7 19.6 25.2C19.6 25.7 19.2 26.1 18.7 26.1Z" fill="#FFD43B" />
        </svg>
      );
    case 'nodejs':
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <path d="M16 2.6L28 9.5V22.5L16 29.4L4 22.5V9.5L16 2.6Z" fill="#339933" />
          <text x="16" y="19.5" textAnchor="middle" fill="#FFF" fontFamily="Space Grotesk, sans-serif" fontSize="9.5" fontWeight="700">JS</text>
        </svg>
      );
    case 'express':
      return (
        <span className="inline-flex h-5 w-5 items-center justify-center rounded-md border border-slate-500/40 bg-slate-800/80 font-display text-[10px] font-bold text-white dark:bg-white/15">
          ex
        </span>
      );
    case 'php':
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <ellipse cx="16" cy="16" rx="14.5" ry="9.5" fill="#777BB4" />
          <text x="16" y="19.5" textAnchor="middle" fill="#FFF" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="10" fontWeight="800" fontStyle="italic">php</text>
        </svg>
      );
    case 'c':
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <path d="M16 2.5L28 9.2V22.8L16 29.5L4 22.8V9.2L16 2.5Z" fill="#00599C" />
          <path d="M16 9.5C19.2 9.5 21.8 11.6 22.4 14.5L19 15.2C18.6 13.7 17.4 12.8 16 12.8C13.9 12.8 12.6 14.2 12.6 16C12.6 17.9 13.9 19.2 16 19.2C17.5 19.2 18.7 18.3 19.1 16.9L22.5 17.6C21.8 20.5 19.3 22.5 16 22.5C12.1 22.5 9.2 19.8 9.2 16C9.2 12.2 12.1 9.5 16 9.5Z" fill="#FFF" />
        </svg>
      );
    case 'cpp':
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <path d="M16 2.5L28 9.2V22.8L16 29.5L4 22.8V9.2L16 2.5Z" fill="#004482" />
          <path d="M13.8 10C16.5 10 18.5 11.5 19.2 13.8L16.3 14.6C15.9 13.4 15 12.8 13.8 12.8C12 12.8 10.9 14.1 10.9 16C10.9 17.9 12 19.2 13.8 19.2C15.1 19.2 16 18.5 16.4 17.3L19.3 18C18.6 20.4 16.5 22 13.8 22C10.3 22 7.8 19.6 7.8 16C7.8 12.4 10.3 10 13.8 10Z" fill="#FFF" />
          <path d="M21.2 14.5H22.6V17.5H21.2V14.5ZM20.4 15.3H23.4V16.7H20.4V15.3Z" fill="#93C5FD" />
          <path d="M25.2 14.5H26.6V17.5H25.2V14.5ZM24.4 15.3H27.4V16.7H24.4V15.3Z" fill="#93C5FD" />
        </svg>
      );
    case 'java':
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <path d="M17.4 4.5C15.5 7 19.2 8.8 16.6 12C14.7 9.9 17 8.1 14.8 5.8C13.6 7.5 13 9.2 14.6 11.4C15.5 12.7 13.9 13.9 13.9 13.9C13.9 13.9 18.2 12.7 17.9 9.5C17.8 8 16.5 6.8 17.4 4.5Z" fill="#EA580C" />
          <path d="M9 17.2H22.2C22.2 21 19.8 23.4 15.6 23.4C11.4 23.4 9 21 9 17.2Z" fill="#2563EB" />
          <path d="M22.2 18.2H23.6C25 18.2 26 19.1 26 20.2C26 21.3 25 22.2 23.6 22.2H21.7" stroke="#2563EB" strokeWidth="2" fill="none" />
          <path d="M7.5 25.5C12.2 27.1 19.2 27.1 23.9 25.5" stroke="#EA580C" strokeWidth="2.2" strokeLinecap="round" fill="none" />
        </svg>
      );
    case 'mongodb':
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <path d="M16 3C16 3 22.8 9.2 22.8 17.4C22.8 23.2 18.8 26.8 16.7 28L16.4 29.5H15.6L15.3 28C13.2 26.8 9.2 23.2 9.2 17.4C9.2 9.2 16 3 16 3Z" fill="#10AA50" />
          <path d="M16 5V28" stroke="#D1FAE5" strokeWidth="1.2" strokeOpacity="0.65" />
        </svg>
      );
    case 'mysql':
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <rect x="2.5" y="6" width="27" height="20" rx="6" fill="#00758F" />
          <text x="16" y="19.5" textAnchor="middle" fill="#FFF" fontFamily="Space Grotesk, sans-serif" fontSize="8.8" fontWeight="700">SQL</text>
        </svg>
      );
    case 'oracle':
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <rect x="2.5" y="9" width="27" height="14" rx="7" fill="none" stroke="#F80000" strokeWidth="3.8" />
        </svg>
      );
    case 'sql':
      return <Database className={`${className} text-cyanX-500 dark:text-cyanX-400`} />;
    case 'gemini':
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="gemGrad" x1="4" y1="4" x2="28" y2="28" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#4285F4" />
              <stop offset="50%" stopColor="#8B5CF6" />
              <stop offset="100%" stopColor="#22D3EE" />
            </linearGradient>
          </defs>
          <path d="M16 2C16 11 21 16 30 16C21 16 16 21 16 30C16 21 11 16 2 16C11 16 16 11 16 2Z" fill="url(#gemGrad)" />
        </svg>
      );
    case 'genai':
      return <Bot className={`${className} text-indigoX-500 dark:text-indigoX-400`} />;
    case 'sentiment':
      return <Activity className={`${className} text-cyanX-500 dark:text-cyanX-400`} />;
    case 'newsapi':
      return <Newspaper className={`${className} text-violetX-500 dark:text-violetX-400`} />;
    case 'maps':
      return <MapPin className={`${className} text-emerald-500`} />;
    case 'api':
      return <Webhook className={`${className} text-indigoX-500 dark:text-cyanX-400`} />;
    case 'jwt':
      return <ShieldCheck className={`${className} text-violetX-500 dark:text-violetX-400`} />;
    case 'git':
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <path d="M14.7 3.3C15.4 2.6 16.6 2.6 17.3 3.3L28.7 14.7C29.4 15.4 29.4 16.6 28.7 17.3L17.3 28.7C16.6 29.4 15.4 29.4 14.7 28.7L3.3 17.3C2.6 16.6 2.6 15.4 3.3 14.7L14.7 3.3Z" fill="#F05032" />
          <circle cx="16" cy="11.5" r="2" fill="#FFF" />
          <circle cx="16" cy="20.5" r="2" fill="#FFF" />
          <circle cx="20.5" cy="16" r="2" fill="#FFF" />
          <path d="M16 11.5V20.5M16 11.5L20.5 16" stroke="#FFF" strokeWidth="1.8" />
        </svg>
      );
    case 'github':
      return (
        <svg viewBox="0 0 24 24" className={`${className} text-slate-900 dark:text-white`} fill="currentColor" aria-hidden="true">
          <path d="M12 2C6.48 2 2 6.58 2 12.26c0 4.5 2.87 8.32 6.84 9.67.5.09.68-.22.68-.49 0-.24-.01-.88-.01-1.72-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.5-1.11-1.5-.91-.64.07-.63.07-.63 1 .07 1.53 1.05 1.53 1.05.9 1.56 2.35 1.11 2.92.85.09-.66.35-1.11.63-1.37-2.22-.26-4.55-1.14-4.55-5.08 0-1.12.39-2.04 1.03-2.76-.1-.26-.45-1.3.1-2.71 0 0 .84-.28 2.75 1.05a9.35 9.35 0 0 1 5 0c1.91-1.33 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.64 1.03 2.76 0 3.95-2.34 4.82-4.57 5.07.36.32.68.94.68 1.9 0 1.37-.01 2.47-.01 2.81 0 .27.18.59.69.49A10.27 10.27 0 0 0 22 12.26C22 6.58 17.52 2 12 2Z" />
        </svg>
      );
    case 'vscode':
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <path d="M23.5 4.2L12.4 14.3L6.2 9.6L4 11V21L6.2 22.4L12.4 17.7L23.5 27.8L28 25.7V6.3L23.5 4.2Z" fill="#007ACC" />
          <path d="M23.5 4.2V27.8L28 25.7V6.3L23.5 4.2Z" fill="#1F9CF0" />
          <path d="M12.4 16L22.5 8.5V23.5L12.4 16Z" fill="#0065A9" />
        </svg>
      );
    case 'postman':
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <circle cx="16" cy="16" r="13" fill="#FF6C37" />
          <path d="M21.5 10.5L11.5 18L15 19L16 22.5L21.5 10.5Z" fill="#FFF" />
        </svg>
      );
    case 'xampp':
      return <Server className={`${className} text-orange-500`} />;
    case 'vercel':
      return (
        <svg viewBox="0 0 24 24" className={`${className} text-slate-900 dark:text-white`} fill="currentColor" aria-hidden="true">
          <path d="M12 3L22 20H2L12 3Z" />
        </svg>
      );
    case 'render':
      return (
        <svg viewBox="0 0 24 24" className={`${className} text-slate-900 dark:text-cyanX-400`} fill="currentColor" aria-hidden="true">
          <path d="M18.5 3.5A5.5 5.5 0 0 0 13 9v.5a3.5 3.5 0 0 1-3.5 3.5H4v7.5h6V16a3 3 0 0 1 3-3h5.5A5.5 5.5 0 0 0 18.5 3.5Z" />
        </svg>
      );
    case 'graphic-design':
      return <Palette className={`${className} text-violetX-500 dark:text-violetX-400`} />;
    case 'canva':
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <circle cx="16" cy="16" r="13.5" fill="url(#canvaG)" />
          <defs>
            <linearGradient id="canvaG" x1="2" y1="2" x2="30" y2="30" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#00C4CC" />
              <stop offset="100%" stopColor="#7D2AE8" />
            </linearGradient>
          </defs>
          <text x="16" y="20.5" textAnchor="middle" fill="#FFF" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="13.5" fontWeight="700" fontStyle="italic">C</text>
        </svg>
      );
    case 'excel':
      return <FileSpreadsheet className={`${className} text-emerald-500`} />;
    case 'word':
      return <FileText className={`${className} text-blue-500`} />;
    case 'powerpoint':
      return <Presentation className={`${className} text-orange-500`} />;
    case 'data-entry':
      return <Keyboard className={`${className} text-cyanX-500 dark:text-cyanX-400`} />;
    case 'doc-format':
      return <Sparkles className={`${className} text-violetX-500 dark:text-violetX-400`} />;
    case 'problem':
      return <Lightbulb className={`${className} text-amber-500`} />;
    case 'communication':
      return <MessageSquare className={`${className} text-indigoX-500 dark:text-indigoX-400`} />;
    case 'teamwork':
      return <Users className={`${className} text-cyanX-500 dark:text-cyanX-400`} />;
    case 'time':
      return <Clock className={`${className} text-violetX-500 dark:text-violetX-400`} />;
    default:
      return <Code2 className={`${className} text-indigoX-500`} />;
  }
}
