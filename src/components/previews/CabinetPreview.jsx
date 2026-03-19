import React from 'react';

const CabinetPreview = React.memo(({ color }) => (
  <svg width="60" height="60" viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="15" y="15" width="30" height="35" fill={color} />
    <line x1="15" y1="27" x2="45" y2="27" stroke="rgba(0,0,0,0.3)" strokeWidth="1" />
    <line x1="15" y1="39" x2="45" y2="39" stroke="rgba(0,0,0,0.3)" strokeWidth="1" />
    <circle cx="30" cy="21" r="2" fill="#333" />
    <circle cx="30" cy="33" r="2" fill="#333" />
    <circle cx="30" cy="45" r="2" fill="#333" />
  </svg>
));

CabinetPreview.displayName = 'CabinetPreview';

export default CabinetPreview;
