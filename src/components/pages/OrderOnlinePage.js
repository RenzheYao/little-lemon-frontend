import React from 'react';
import { COLORS } from '../../constants/colors';
import { CustomStyles } from '../../styles/typography';

const OrderOnlinePage = () => (
  <div className="py-20 text-center">
    <h1 className={`${CustomStyles.h1}`} style={{ color: COLORS.primaryGreen }}>Order Delivery</h1>
    <p className="text-xl mt-4">This is the menu and online ordering system.</p>
  </div>
);

export default OrderOnlinePage;