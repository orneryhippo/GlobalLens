
import React from 'react';
import { Globe, TrendingUp, Users, ShieldAlert, Leaf } from 'lucide-react';
import { Category } from './types';

export const CATEGORIES = [
  { id: Category.GEOGRAPHIC, label: 'Geographic', icon: <Globe className="w-5 h-5" /> },
  { id: Category.ECONOMIC, label: 'Economic', icon: <TrendingUp className="w-5 h-5" /> },
  { id: Category.SOCIAL, label: 'Social', icon: <Users className="w-5 h-5" /> },
  { id: Category.POLITICAL, label: 'Political', icon: <ShieldAlert className="w-5 h-5" /> },
  { id: Category.ENVIRONMENTAL, label: 'Environmental', icon: <Leaf className="w-5 h-5" /> },
];

export const GLOBE_CONFIG = {
  texture: 'https://unpkg.com/three-globe/example/img/earth-dark.jpg',
  bump: 'https://unpkg.com/three-globe/example/img/earth-topology.png',
  night: 'https://unpkg.com/three-globe/example/img/earth-night.jpg',
};
