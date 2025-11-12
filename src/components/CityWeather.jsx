import React from 'react';

const CityWeather = ({ city, temperature, condition, humidity }) => {
  const cardStyle = {
    backgroundColor: temperature > 30 ? '#ffcccc' : '#cce5ff',
    padding: '1rem',
    borderRadius: '8px',
    marginBottom: '1rem',
    boxShadow: '0 2px 6px rgba(0,0,0,0.1)',
    width: '220px',
    textAlign: 'center',
  };

  return (
    <div style={{cardStyle}}>
      <h3>{city}</h3>
      <p><strong>Temperature:</strong> {temperature}°C</p>
      <p><strong>Condition:</strong> {condition}</p>
      <p><strong>Humidity:</strong> {humidity}%</p>
    </div>
  );
};

export default CityWeather;