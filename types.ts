import React from 'react';

export interface ServiceItem {
  id: number;
  title: string;
  description: string;
  icon?: React.ReactNode;
}

export interface TestimonialItem {
  id: number;
  name: string;
  treatment: string;
  text: string;
  image: string;
}

export interface NavItem {
  label: string;
  href: string;
}