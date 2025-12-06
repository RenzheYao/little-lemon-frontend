import React from 'react';
import { COLORS } from '../../constants/colors';
import { CustomStyles } from '../../styles/typography';

const AboutPage = () => (
  <div className="py-20 text-center">
    <h1 className={`${CustomStyles.h1}`} style={{ color: COLORS.primaryGreen }}>Our Story</h1>
    <p className="text-xl mt-4">This page describes the history of Little Lemon.</p>
  </div>
);

export default AboutPage;