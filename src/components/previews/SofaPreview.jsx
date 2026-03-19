import React from 'react';

const SofaPreview = React.memo(({ color }) => (
  <svg width="60" height="60" viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="8" y="18" width="44" height="14" rx="2" fill={color} />
    <rect x="8" y="30" width="44" height="10" rx="1" fill={color} />
    <rect x="4" y="24" width="6" height="18" rx="1" fill="#555" />
    <rect x="50" y="24" width="6" height="18" rx="1" fill="#555" />
    <rect x="10" y="40" width="4" height="8" fill="#333" />
    <rect x="46" y="40" width="4" height="8" fill="#333" />
  </svg>
));

SofaPreview.displayName = 'SofaPreview';

export default SofaPreview;
