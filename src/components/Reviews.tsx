import React, { useState, useEffect } from 'react';

const YandexReviewsIframe: React.FC = () => {
  const [height, setHeight] = useState(''); 

  useEffect(() => {
    function handleResize() {
      if (window.innerWidth < 640) {
        setHeight('700px'); 
      } else {
        setHeight('300px');
      }
    }
    handleResize(); // установка при первом рендере
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <iframe
      src="https://swdgts.ru/7ce3e86fa81459ee885384bcae9d902c"
      width="100%"
      height={height}
      style={{ border: 'none' }}
    />
  );
};

export default YandexReviewsIframe;
