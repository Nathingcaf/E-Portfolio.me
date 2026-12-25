import React from 'react';

export type TechIconKey =
  | 'html'
  | 'css'
  | 'javascript'
  | 'bootstrap'
  | 'jquery'
  | 'ajax'
  | 'tailwind'
  | 'react'
  | 'reactnative'
  | 'typescript'
  | 'nextjs'
  | 'expo'
  | 'vite'
  | 'nodejs'
  | 'python'
  | 'php'
  | 'codeigniter'
  | 'java'
  | 'javaswing'
  | 'jdbc'
  | 'kotlin'
  | 'cpp'
  | 'fastapi'
  | 'oauth'
  | 'jwt'
  | 'firebase'
  | 'postgresql'
  | 'mysql'
  | 'sqlite'
  | 'docker'
  | 'vercel'
  | 'pytorch'
  | 'tensorflow'
  | 'yolov8'
  | 'pandas'
  | 'numpy'
  | 'opencv'
  | 'git'
  | 'github'
  | 'vscode'
  | 'intellij'
  | 'pycharm'
  | 'postman'
  | 'bruno'
  | 'codex'
  | 'antigravity'
  | 'figma'
  | 'unity'
  | 'blender'
  | 'discord'
  | 'trello';

interface TechIconProps {
  icon: TechIconKey;
  className?: string;
  colored?: boolean;
}

const TECH_ICON_COLORS: Record<TechIconKey, string> = {
  html: '#E34F26',
  css: '#1572B6',
  javascript: '#EAB308',
  bootstrap: '#7952B3',
  jquery: '#0769AD',
  ajax: '#0EA5E9',
  tailwind: '#06B6D4',
  react: '#06B6D4',
  reactnative: '#38BDF8',
  typescript: '#3178C6',
  nextjs: 'currentColor',
  expo: 'currentColor',
  vite: '#8B5CF6',
  nodejs: '#22C55E',
  python: '#3776AB',
  php: '#777BB4',
  codeigniter: '#EF4444',
  java: '#F97316',
  javaswing: '#2563EB',
  jdbc: '#0EA5E9',
  kotlin: '#7F52FF',
  cpp: '#00599C',
  fastapi: '#059669',
  oauth: '#0284C7',
  jwt: '#D946EF',
  firebase: '#F59E0B',
  postgresql: '#3B82F6',
  mysql: '#00758F',
  sqlite: '#0EA5E9',
  docker: '#2496ED',
  vercel: 'currentColor',
  pytorch: '#EE4C2C',
  tensorflow: '#FF6F00',
  yolov8: '#0EA5E9',
  pandas: '#6366F1',
  numpy: '#0284C7',
  opencv: '#10B981',
  git: '#F05032',
  github: 'currentColor',
  vscode: '#007ACC',
  intellij: '#EC4899',
  pycharm: '#22C55E',
  postman: '#FF6C37',
  bruno: '#F59E0B',
  codex: 'currentColor',
  antigravity: '#6366F1',
  figma: '#F24E1E',
  unity: '#64748B',
  blender: '#F5792A',
  discord: '#5865F2',
  trello: '#0052CC',
};

export const TechIcon: React.FC<TechIconProps> = ({
  icon,
  className = 'w-4 h-4',
  colored = false,
}) => {
  const renderSvg = () => {
    switch (icon) {
    case 'html':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M4.5 3.5H19.5L18 18.5L12 20.5L6 18.5L4.5 3.5Z" stroke="currentColor" strokeWidth="1.65" strokeLinejoin="round" />
          <path d="M15.5 8H8.8L9.1 11.8H14.9L14.5 15.2L12 16L9.5 15.2L9.4 13.8" stroke="currentColor" strokeWidth="1.55" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'css':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M4.5 3.5H19.5L18 18.5L12 20.5L6 18.5L4.5 3.5Z" stroke="currentColor" strokeWidth="1.65" strokeLinejoin="round" />
          <path d="M8.8 8H15.2L14.9 11.5H9.6M14.9 11.5L14.5 15.2L12 16L9.5 15.2L9.3 13.7" stroke="currentColor" strokeWidth="1.55" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'javascript':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="2" stroke="currentColor" strokeWidth="1.65" />
          <path d="M11 10.5V15.5C11 16.6 10.2 17.3 9.1 17.3C8.3 17.3 7.8 16.9 7.5 16.3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M17.2 11.6C16.8 10.9 16.1 10.6 15.3 10.6C14.2 10.6 13.6 11.2 13.6 11.9C13.6 12.8 14.3 13.1 15.5 13.5C16.7 13.9 17.4 14.4 17.4 15.4C17.4 16.5 16.5 17.3 15.2 17.3C14.1 17.3 13.4 16.8 13.1 16.1" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case 'bootstrap':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="3.5" y="4" width="17" height="16" rx="3" stroke="currentColor" strokeWidth="1.65" />
          <path d="M9.5 8V16H13C14.3 16 15.2 15.2 15.2 13.9C15.2 12.9 14.6 12.2 13.6 11.9C14.3 11.6 14.8 11 14.8 10.1C14.8 8.9 13.9 8 12.7 8H9.5ZM9.5 11.8H12.6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'jquery':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M5.5 8.5C4.5 13.5 8.2 18.5 13.8 18.5C16.4 18.5 18.5 17.4 19.8 15.6" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
          <path d="M9.8 6.8C9.2 10.5 11.8 14.2 15.8 14.2C17.5 14.2 19 13.5 19.9 12.3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M14.2 5.5C13.9 7.8 15.4 9.8 17.8 9.8C18.8 9.8 19.6 9.4 20.2 8.7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case 'ajax':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M5 10A7 7 0 0 1 18 7.5L19.5 9" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M19.5 5.5V9H16" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M19 14A7 7 0 0 1 6 16.5L4.5 15" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M4.5 18.5V15H8" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'tailwind':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M6 10.5C6.8 7.8 8.5 6.5 11.2 6.5C14.8 6.5 15.3 9.2 17.2 9.6C18.5 9.9 19.6 9.3 20.4 8C19.6 10.7 17.9 12 15.2 12C11.6 12 11.1 9.3 9.2 8.9C7.9 8.6 6.8 9.2 6 10.5Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M3.6 16C4.4 13.3 6.1 12 8.8 12C12.4 12 12.9 14.7 14.8 15.1C16.1 15.4 17.2 14.8 18 13.5C17.2 16.2 15.5 17.5 12.8 17.5C9.2 17.5 8.7 14.8 6.8 14.4C5.5 14.1 4.4 14.7 3.6 16Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
        </svg>
      );
    case 'react':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="1.8" fill="currentColor" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" stroke="currentColor" strokeWidth="1.5" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(60 12 12)" stroke="currentColor" strokeWidth="1.5" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(120 12 12)" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      );
    case 'reactnative':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="6.5" y="2.5" width="11" height="19" rx="2" stroke="currentColor" strokeWidth="1.55" />
          <circle cx="12" cy="11.5" r="1.3" fill="currentColor" />
          <ellipse cx="12" cy="11.5" rx="4.2" ry="1.8" transform="rotate(35 12 11.5)" stroke="currentColor" strokeWidth="1.35" />
          <ellipse cx="12" cy="11.5" rx="4.2" ry="1.8" transform="rotate(-35 12 11.5)" stroke="currentColor" strokeWidth="1.35" />
          <line x1="10.5" y1="18.5" x2="13.5" y2="18.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case 'typescript':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="2" stroke="currentColor" strokeWidth="1.65" />
          <path d="M7.5 11H12.5M10 11V17.3" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" />
          <path d="M17.4 12C17 11.3 16.2 10.9 15.3 10.9C14.2 10.9 13.6 11.5 13.6 12.3C13.6 13.2 14.4 13.6 15.6 14C16.8 14.4 17.5 14.9 17.5 15.9C17.5 16.8 16.6 17.4 15.3 17.4C14.3 17.4 13.6 17 13.2 16.3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case 'nextjs':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="9.5" stroke="currentColor" strokeWidth="1.65" />
          <path d="M8.5 16V8L16.8 18.2" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" />
          <path d="M15.5 8V13" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" />
        </svg>
      );
    case 'expo':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M3.5 18.5L11.2 5.2C11.6 4.5 12.4 4.5 12.8 5.2L20.5 18.5L17.2 18.5L12 9.6L6.8 18.5H3.5Z" stroke="currentColor" strokeWidth="1.65" strokeLinejoin="round" />
        </svg>
      );
    case 'vite':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M3.5 5.5L11.8 20.5L20.5 5.5L12.5 7.5L3.5 5.5Z" stroke="currentColor" strokeWidth="1.65" strokeLinejoin="round" />
          <path d="M13 4L10.2 11.2H13.8L11.5 16.8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'nodejs':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M12 2.5L20 7.2V16.8L12 21.5L4 16.8V7.2L12 2.5Z" stroke="currentColor" strokeWidth="1.65" strokeLinejoin="round" />
          <path d="M9.5 15V9.5L14.5 14.5V9" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'python':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M12 3C8.8 3 8 4.4 8 6.5V8.5H13V9.5H6.5C4.5 9.5 3 10.8 3 13.5C3 16.2 4.5 17.5 6.5 17.5H8V15.2C8 13.5 9.3 12.2 11 12.2H15C16.2 12.2 17 11.4 17 10.2V6.5C17 4.4 15.5 3 12 3Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M12 21C15.2 21 16 19.6 16 17.5V15.5H11V14.5H17.5C19.5 14.5 21 13.2 21 10.5C21 7.8 19.5 6.5 17.5 6.5H17" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="10.2" cy="5.8" r="0.9" fill="currentColor" />
          <circle cx="13.8" cy="18.2" r="0.9" fill="currentColor" />
        </svg>
      );
    case 'php':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <ellipse cx="12" cy="12" rx="9.5" ry="6" stroke="currentColor" strokeWidth="1.65" />
          <path d="M6.8 14.2L7.5 9.8H9.4C10.3 9.8 10.7 10.3 10.6 11.1C10.5 11.9 9.9 12.4 9 12.4H7.2" stroke="currentColor" strokeWidth="1.45" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M11.8 14.2L12.5 9.5M12.1 11.8H14.2M14.5 9.8L13.8 14.2" stroke="currentColor" strokeWidth="1.45" strokeLinecap="round" />
          <path d="M15.8 14.2L16.5 9.8H18C18.8 9.8 19.2 10.3 19.1 11.1C19 11.9 18.4 12.4 17.5 12.4H16.2" stroke="currentColor" strokeWidth="1.45" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'codeigniter':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M12.5 3C12.5 3 17.5 6.8 17.5 12.4C17.5 16.6 14.8 20 11.5 20.5C13.2 18.8 13.5 16.2 11.8 14.5C10.5 16 9.8 17.8 10.5 20.2C7.2 19.2 5.5 16.4 5.5 13C5.5 9.2 8.8 6.8 12.5 3Z" stroke="currentColor" strokeWidth="1.65" strokeLinejoin="round" />
        </svg>
      );
    case 'java':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M10 4C8.5 5.5 11.5 6.8 10 8.5M14 4.5C12.5 6 15.5 7.2 14 8.8" stroke="currentColor" strokeWidth="1.55" strokeLinecap="round" />
          <path d="M6.5 11H16V14.5C16 16.7 14.2 18.5 12 18.5H10.5C8.3 18.5 6.5 16.7 6.5 14.5V11Z" stroke="currentColor" strokeWidth="1.65" strokeLinejoin="round" />
          <path d="M16 12H17.8C18.9 12 19.8 12.9 19.8 14C19.8 15.1 18.9 16 17.8 16H16" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M5.5 20.5H17.5" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" />
        </svg>
      );
    case 'javaswing':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="3" y="4" width="18" height="16" rx="2.5" stroke="currentColor" strokeWidth="1.65" />
          <path d="M3 8.8H21" stroke="currentColor" strokeWidth="1.55" />
          <circle cx="6.2" cy="6.4" r="0.9" fill="currentColor" />
          <circle cx="9.1" cy="6.4" r="0.9" fill="currentColor" />
          <path d="M9 8.8V20M9 14.2H21" stroke="currentColor" strokeWidth="1.45" />
        </svg>
      );
    case 'jdbc':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <ellipse cx="12" cy="5.5" rx="6.5" ry="2.6" stroke="currentColor" strokeWidth="1.6" />
          <path d="M5.5 5.5V10.5C5.5 11.9 8.4 13.1 12 13.1C15.6 13.1 18.5 11.9 18.5 10.5V5.5" stroke="currentColor" strokeWidth="1.6" />
          <path d="M5.5 10.5V15.5C5.5 16.9 8.4 18.1 12 18.1C15.6 18.1 18.5 16.9 18.5 15.5V10.5" stroke="currentColor" strokeWidth="1.6" />
          <path d="M9 21H15M12 18.1V21" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" />
        </svg>
      );
    case 'kotlin':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M4.5 4.5H19.5L12 12L19.5 19.5H4.5V4.5Z" stroke="currentColor" strokeWidth="1.65" strokeLinejoin="round" />
          <path d="M4.5 14.5L14.5 4.5" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      );
    case 'cpp':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M12 2.5L20 7.2V16.8L12 21.5L4 16.8V7.2L12 2.5Z" stroke="currentColor" strokeWidth="1.65" strokeLinejoin="round" />
          <path d="M11.2 9.2C10.5 8.6 9.5 8.5 8.6 9C7.5 9.6 7 10.8 7 12C7 13.2 7.5 14.4 8.6 15C9.5 15.5 10.5 15.4 11.2 14.8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M13.3 12H15.9M14.6 10.7V13.3" stroke="currentColor" strokeWidth="1.45" strokeLinecap="round" />
          <path d="M17.1 12H19.3M18.2 10.9V13.1" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      );
    case 'fastapi':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="9.5" stroke="currentColor" strokeWidth="1.65" />
          <path d="M13 5.8L7.8 12.8H12L11 18.2L16.2 11.2H12L13 5.8Z" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" />
        </svg>
      );
    case 'oauth':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M12 3L19 6V11.5C19 16.2 16 19.8 12 21C8 19.8 5 16.2 5 11.5V6L12 3Z" stroke="currentColor" strokeWidth="1.65" strokeLinejoin="round" />
          <circle cx="12" cy="11" r="2.2" stroke="currentColor" strokeWidth="1.55" />
          <path d="M12 13.2V16.5M12 15.2H13.8" stroke="currentColor" strokeWidth="1.55" strokeLinecap="round" />
        </svg>
      );
    case 'jwt':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="2.2" stroke="currentColor" strokeWidth="1.6" />
          <path d="M12 3V8.2M12 15.8V21M3 12H8.2M15.8 12H21M5.6 5.6L9.3 9.3M14.7 14.7L18.4 18.4M18.4 5.6L14.7 9.3M9.3 14.7L5.6 18.4" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" />
        </svg>
      );
    case 'firebase':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M5.5 18L7.8 4.5L11.5 11.2L14.2 6.8L18.5 18L12 21.2L5.5 18Z" stroke="currentColor" strokeWidth="1.65" strokeLinejoin="round" />
          <path d="M5.5 18L14.2 6.8" stroke="currentColor" strokeWidth="1.45" strokeLinecap="round" />
        </svg>
      );
    case 'postgresql':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <ellipse cx="12" cy="6" rx="7.5" ry="3" stroke="currentColor" strokeWidth="1.65" />
          <path d="M4.5 6V12C4.5 13.7 7.9 15 12 15C16.1 15 19.5 13.7 19.5 12V6" stroke="currentColor" strokeWidth="1.65" />
          <path d="M4.5 12V18C4.5 19.7 7.9 21 12 21C16.1 21 19.5 19.7 19.5 18V12" stroke="currentColor" strokeWidth="1.65" />
        </svg>
      );
    case 'mysql':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <ellipse cx="10.5" cy="6.5" rx="6.5" ry="2.6" stroke="currentColor" strokeWidth="1.6" />
          <path d="M4 6.5V16.5C4 18 6.9 19.2 10.5 19.2C12 19.2 13.4 19 14.5 18.6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M17 6.5V11" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M13.5 15.5C15.2 13 18.2 12.8 20.5 14.8C18.8 15.2 17.8 16.4 17.5 18.5C16 17.8 14.6 16.8 13.5 15.5Z" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" />
        </svg>
      );
    case 'sqlite':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="4" y="4" width="11" height="16" rx="1.8" stroke="currentColor" strokeWidth="1.6" />
          <path d="M7 8H12M7 11.5H11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M19.8 4.8C16.2 6.2 13.2 10.5 11.8 19.5C15.5 17.2 19.2 12.5 19.8 4.8Z" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" />
        </svg>
      );
    case 'docker':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M3 13.5H18.5C19.8 13.5 21 12.7 21.5 11.5C20.4 11.2 19.5 11.3 18.8 11.9C18.5 10.8 17.6 10.2 16.8 10.2C16.2 10.9 16 11.9 16.3 13.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M3.5 13.5C3.5 17.2 6.5 19.5 11.2 19.5C16.2 19.5 19.2 16.8 19.8 13.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          <rect x="6" y="10" width="2.8" height="2.8" stroke="currentColor" strokeWidth="1.4" />
          <rect x="9.3" y="10" width="2.8" height="2.8" stroke="currentColor" strokeWidth="1.4" />
          <rect x="12.6" y="10" width="2.8" height="2.8" stroke="currentColor" strokeWidth="1.4" />
          <rect x="9.3" y="6.8" width="2.8" height="2.8" stroke="currentColor" strokeWidth="1.4" />
        </svg>
      );
    case 'vercel':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M12 4.2L20.8 19.2H3.2L12 4.2Z" stroke="currentColor" strokeWidth="1.75" strokeLinejoin="round" />
        </svg>
      );
    case 'pytorch':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M12 5L7.8 9.2A6.5 6.5 0 1 0 17 9.5" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
          <path d="M12 5V2.8" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
          <circle cx="15.8" cy="6.2" r="1.3" fill="currentColor" />
        </svg>
      );
    case 'tensorflow':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M12 3L20 7.5V11L14.2 7.8V20.5L11 18.8V12.5L14.2 14.2M12 3L4 7.5V11L9.8 7.8V19.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'yolov8':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M4 8V4H8M16 4H20V8M20 16V20H16M8 20H4V16" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="8" y="8" width="8" height="8" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="12" cy="12" r="1.5" fill="currentColor" />
        </svg>
      );
    case 'pandas':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="5" y="5" width="2.6" height="14" rx="0.8" stroke="currentColor" strokeWidth="1.55" />
          <rect x="10.7" y="3.5" width="2.6" height="5" rx="0.8" stroke="currentColor" strokeWidth="1.55" />
          <rect x="10.7" y="15.5" width="2.6" height="5" rx="0.8" stroke="currentColor" strokeWidth="1.55" />
          <rect x="10.7" y="10.7" width="2.6" height="2.6" fill="currentColor" />
          <rect x="16.4" y="5" width="2.6" height="14" rx="0.8" stroke="currentColor" strokeWidth="1.55" />
        </svg>
      );
    case 'numpy':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M12 3L20 7.5V16.5L12 21L4 16.5V7.5L12 3Z" stroke="currentColor" strokeWidth="1.65" strokeLinejoin="round" />
          <path d="M12 12L20 7.5M12 12L4 7.5M12 12V21" stroke="currentColor" strokeWidth="1.45" />
        </svg>
      );
    case 'opencv':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M14.2 8.2A4 4 0 1 0 9.8 8.2" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
          <path d="M9.5 14.3A4 4 0 1 0 7.5 18.2" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
          <path d="M16.5 18.2A4 4 0 1 0 14.5 14.3" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
        </svg>
      );
    case 'git':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <circle cx="7" cy="6" r="2" stroke="currentColor" strokeWidth="1.65" />
          <circle cx="7" cy="18" r="2" stroke="currentColor" strokeWidth="1.65" />
          <circle cx="17" cy="9" r="2" stroke="currentColor" strokeWidth="1.65" />
          <path d="M7 8V16" stroke="currentColor" strokeWidth="1.65" />
          <path d="M17 11C17 14 14.5 15 11 15H7" stroke="currentColor" strokeWidth="1.65" />
        </svg>
      );
    case 'github':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
          />
        </svg>
      );
    case 'vscode':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M17 3.5L20.5 5.2V18.8L17 20.5L7.5 11.2L4.2 13.8L3 12.6L6.2 9.8L3 7L4.2 5.8L7.5 8.4L17 3.5Z" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" />
          <path d="M17 3.5V20.5" stroke="currentColor" strokeWidth="1.45" />
        </svg>
      );
    case 'intellij':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="3.5" y="3.5" width="17" height="17" rx="2" stroke="currentColor" strokeWidth="1.65" />
          <path d="M7.5 8H10.5M9 8V13.5M7.5 13.5H10.5" stroke="currentColor" strokeWidth="1.55" strokeLinecap="round" />
          <path d="M15.5 8V12.2C15.5 13.2 14.8 13.8 13.8 13.8C13.1 13.8 12.6 13.4 12.4 12.9" stroke="currentColor" strokeWidth="1.55" strokeLinecap="round" />
          <path d="M7.5 17H13.5" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" />
        </svg>
      );
    case 'pycharm':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="3.5" y="3.5" width="17" height="17" rx="2" stroke="currentColor" strokeWidth="1.65" />
          <path d="M7.5 13.5V8H9.8C10.8 8 11.4 8.6 11.4 9.5C11.4 10.4 10.8 11 9.8 11H7.5" stroke="currentColor" strokeWidth="1.55" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M16.6 8.8C16 8.2 15.2 8 14.4 8.3C13.5 8.7 13 9.7 13 10.8C13 11.9 13.5 12.9 14.4 13.3C15.2 13.6 16 13.4 16.6 12.8" stroke="currentColor" strokeWidth="1.55" strokeLinecap="round" />
          <path d="M7.5 17H13.5" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" />
        </svg>
      );
    case 'postman':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="8.8" stroke="currentColor" strokeWidth="1.65" />
          <path d="M8.5 15.5L15.8 8.2M15.8 8.2H11.5M15.8 8.2V12.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'bruno':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M6 9L4.5 4.5L9.5 6.8H14.5L19.5 4.5L18 9L19.2 14.2L12 19.8L4.8 14.2L6 9Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
          <circle cx="9.5" cy="11.5" r="1" fill="currentColor" />
          <circle cx="14.5" cy="11.5" r="1" fill="currentColor" />
          <path d="M10.5 14.8L12 16L13.5 14.8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'codex':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="3" y="4" width="18" height="16" rx="2" stroke="currentColor" strokeWidth="1.65" />
          <path d="M7 9.5L10 12L7 14.5" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M15.5 8.5V13.5M13 11H18" stroke="currentColor" strokeWidth="1.55" strokeLinecap="round" />
        </svg>
      );
    case 'antigravity':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M12 3.5L18.5 12L12 16.5L5.5 12L12 3.5Z" stroke="currentColor" strokeWidth="1.65" strokeLinejoin="round" />
          <ellipse cx="12" cy="17.5" rx="7.5" ry="2.5" stroke="currentColor" strokeWidth="1.45" />
        </svg>
      );
    case 'figma':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M9.5 3.5H14.5A2.5 2.5 0 0 1 14.5 8.5H9.5A2.5 2.5 0 0 1 9.5 3.5Z" stroke="currentColor" strokeWidth="1.6" />
          <path d="M9.5 8.5H12V13.5H9.5A2.5 2.5 0 0 1 9.5 8.5Z" stroke="currentColor" strokeWidth="1.6" />
          <circle cx="14.5" cy="11" r="2.5" stroke="currentColor" strokeWidth="1.6" />
          <path d="M9.5 13.5H12V16A2.5 2.5 0 1 1 9.5 13.5Z" stroke="currentColor" strokeWidth="1.6" />
        </svg>
      );
    case 'unity':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M12 3L20 7.5V16.5L12 21L4 16.5V7.5L12 3Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M12 7L16.5 9.6V14.8L12 17.4L7.5 14.8V9.6L12 7Z" stroke="currentColor" strokeWidth="1.45" strokeLinejoin="round" />
        </svg>
      );
    case 'blender':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <circle cx="13.5" cy="14" r="5.5" stroke="currentColor" strokeWidth="1.65" />
          <circle cx="13.5" cy="14" r="2" stroke="currentColor" strokeWidth="1.5" />
          <path d="M13.5 8.5H4.5M10.5 5L16.2 9.2M8.2 11.2L3.5 14.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case 'discord':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M6.5 6.5C8.2 5.7 9.8 5.4 12 5.4C14.2 5.4 15.8 5.7 17.5 6.5C19.2 9.2 19.8 12.2 19.5 16.2C17.8 17.5 16 18.2 14.4 18.5L13.5 16.9C12.5 17.1 11.5 17.1 10.5 16.9L9.6 18.5C8 18.2 6.2 17.5 4.5 16.2C4.2 12.2 4.8 9.2 6.5 6.5Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
          <circle cx="9.5" cy="11" r="1.4" fill="currentColor" />
          <circle cx="14.5" cy="11" r="1.4" fill="currentColor" />
        </svg>
      );
    case 'trello':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="3.5" y="3.5" width="17" height="17" rx="2.5" stroke="currentColor" strokeWidth="1.65" />
          <rect x="6.8" y="6.8" width="4" height="9.5" rx="0.8" stroke="currentColor" strokeWidth="1.5" />
          <rect x="13.2" y="6.8" width="4" height="6" rx="0.8" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      );
    }
  };

  if (!colored) return renderSvg();

  return (
    <span className="inline-flex shrink-0" style={{ color: TECH_ICON_COLORS[icon] }}>
      {renderSvg()}
    </span>
  );
};

export const GitHubMark: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
    />
  </svg>
);

export const LinkedInMark: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M19 3A2 2 0 0 1 21 5V19A2 2 0 0 1 19 21H5A2 2 0 0 1 3 19V5A2 2 0 0 1 5 3H19ZM8.34 17.34V10.17H5.96V17.34H8.34ZM7.15 9.18C7.98 9.18 8.5 8.63 8.5 7.94C8.48 7.23 7.98 6.7 7.17 6.7C6.35 6.7 5.82 7.23 5.82 7.94C5.82 8.63 6.33 9.18 7.13 9.18H7.15ZM18.18 17.34V13.38C18.18 11.26 17.05 10 15.32 10C13.99 10 13.4 10.73 13.07 11.24V10.17H10.69C10.72 10.84 10.69 17.34 10.69 17.34H13.07V13.34C13.07 13.12 13.09 12.91 13.15 12.76C13.34 12.33 13.76 11.88 14.48 11.88C15.34 11.88 15.8 12.54 15.8 13.51V17.34H18.18Z" />
  </svg>
);

export const GitLabMark: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <path
      d="M12 20.5L20.8 13.8L18.2 4.5L15.4 11.2H8.6L5.8 4.5L3.2 13.8L12 20.5Z"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinejoin="round"
    />
    <path d="M8.6 11.2L12 20.5L15.4 11.2" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
  </svg>
);
