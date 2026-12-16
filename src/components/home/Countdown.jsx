import React, { useState, useEffect } from "react";

const calculateRemaining = (expiryDate) => {
  if (!Number.isFinite(expiryDate)) {
    return 0;
  }

  return Math.max(0, Math.ceil((expiryDate - Date.now()) / 1000));
};

const Countdown = ({ expiryDate }) => {
  const [remaining, setRemaining] = useState(() =>
    calculateRemaining(expiryDate)
  );

  useEffect(() => {
    const initialRemaining = calculateRemaining(expiryDate);
    setRemaining(initialRemaining);

    if (initialRemaining <= 0) {
      return;
    }

    const interval = setInterval(() => {
      const nextRemaining = calculateRemaining(expiryDate);

      setRemaining(nextRemaining);

      if (nextRemaining <= 0) {
        clearInterval(interval);
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [expiryDate]);

  if (remaining <= 0) {
    return null;
  }

  const hours = Math.floor(remaining / 3600);
  const minutes = Math.floor((remaining % 3600) / 60);
  const seconds = remaining % 60;

  return (
    <div className="de_countdown">
      {hours}h {minutes}m {seconds}s
    </div>
  );
};

export default Countdown;