import React from 'react';

const LoadingSuccessAnimation: React.FC = () => (
  <div className="loader-container mx-auto my-6">
    <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Loading State */}
      <g className="loader-group">
        <circle cx="24" cy="24" r="20" stroke="#e0e0e0" strokeOpacity="0.3" strokeWidth="3" />
        <circle
          className="spinner-arc"
          cx="24"
          cy="24"
          r="20"
          stroke="#050505"
          strokeWidth="3"
          strokeDasharray="31.4 94.2" /* 25% arc */
          strokeLinecap="round"
        />
      </g>
      {/* Success State */}
      <g className="success-group">
        <circle cx="24" cy="24" r="22" fill="#050505" />
        <path
          className="checkmark-path"
          d="M16 24l6 6 10-10"
          stroke="#e0e0e0" /* White checkmark */
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
    </svg>
  </div>
);

export default LoadingSuccessAnimation;
