import React from 'react';

const TablePreview = React.memo(({ color }) => (
  <svg width="60" height="60" viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="10" y="35" width="40" height="4" fill={color} />
    <rect x="14" y="39" width="3" height="16" fill="#555" />
    <rect x="43" y="39" width="3" height="16" fill="#555" />
  </svg>
));

TablePreview.displayName = 'TablePreview';

export default TablePreview;
