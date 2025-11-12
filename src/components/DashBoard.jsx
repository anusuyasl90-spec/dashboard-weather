import React from 'react';
import CityWeather from './CityWeather';

const Dashboard = ({ weatherData }) => {
  return (
    <div className="dashboard-grid">
      {weatherData.map((data, index) => (
        <CityWeather
          key={index}
          city={data.city}
          temperature={data.temperature}
          condition={data.condition}
          humidity={data.humidity}
        />
      ))}
    </div>
  );
};

export default Dashboard;