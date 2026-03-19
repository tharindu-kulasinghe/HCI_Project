import React from 'react';

const BedPreview = React.memo(({ color }) => (
  <svg width="60" height="60" viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="8" y="10" width="44" height="10" rx="1" fill="#5a3e2b" />
    <rect x="8" y="20" width="44" height="20" rx="2" fill={color} />
    <rect x="12" y="22" width="14" height="6" rx="1" fill="#fff" />
    <rect x="34" y="22" width="14" height="6" rx="1" fill="#fff" />
    <rect x="6" y="38" width="48" height="6" rx="1" fill="#5a3e2b" />
    <rect x="10" y="44" width="4" height="6" fill="#333" />
    <rect x="46" y="44" width="4" height="6" fill="#333" />
  </svg>
));

BedPreview.displayName = 'BedPreview';

export default BedPreview;
