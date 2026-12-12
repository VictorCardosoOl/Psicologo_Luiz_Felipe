"use client";

import React from 'react';
import { ScrollProvider } from '../src/context/ScrollContext';

interface SmoothScrollLayoutProps {
  children: React.ReactNode;
}

const SmoothScrollLayout: React.FC<SmoothScrollLayoutProps> = ({ children }) => {
  return <ScrollProvider>{children}</ScrollProvider>;
};

export default SmoothScrollLayout;
