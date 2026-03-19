import React from 'react';

const ChairPreview = React.memo(({ color }) => (
  <svg width="60" height="60" viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="18" y="28" width="24" height="3" fill={color} />
    <rect x="18" y="31" width="3" height="18" fill="#555" />
    <rect x="39" y="31" width="3" height="18" fill="#555" />
    <rect x="18" y="12" width="24" height="16" fill={color} opacity="0.7" />
  </svg>
));

ChairPreview.displayName = 'ChairPreview';

export default ChairPreview;
