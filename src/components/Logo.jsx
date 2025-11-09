import React from 'react';
import img from '../assets/logo.png';

function Logo({ width = '100px' }) {
  return (
    <img src={img} alt="logo"  className="rounded-lg shadow-md" width={width} />
  );
}

export default Logo;
