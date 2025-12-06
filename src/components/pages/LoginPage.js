import React from 'react';
import { COLORS } from '../../constants/colors';
import { CustomStyles } from '../../styles/typography';

const LoginPage = () => (
  <div className="py-20 text-center">
    <h1 className={`${CustomStyles.h1}`} style={{ color: COLORS.primaryGreen }}>Customer Login</h1>
    <p className="text-xl mt-4">This is the customer login/sign-up form.</p>
  </div>
);

export default LoginPage;