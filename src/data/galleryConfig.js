// src/data/galleryConfig.js

// File name ke pehle word se category detect hogi
export const categoryMap = {
  health: 'Health',
  education: 'Education',
  child: 'Child Protection',
  women: 'Women Empowerment',
  disabled: 'Disabled Support',
  community: 'Community Welfare',
};

// Gallery mein dikhne wali categories (filter buttons)
export const categories = [
  'All',
  'Health',
  'Education',
  'Child Protection',
  'Women Empowerment',
  'Disabled Support',
  'Community Welfare',
];

// File name ko readable title mein convert karega
// "health-medical-camp-2026" → "Health Medical Camp 2026"
export const formatTitle = (fileName) => {
  return fileName
    .replace(/[-_]/g, ' ')
    .replace(/\b\w/g, (c) => c.toUpperCase());
};

// File name se category detect karega
export const detectCategory = (fileName) => {
  const firstWord = fileName.split('-')[0].toLowerCase();
  return categoryMap[firstWord] || 'Community Welfare';
};