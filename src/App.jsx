import React from 'react';
import Dashboard from './components/DashBoard';

const App = () => {
  const weatherData = [
    { city: 'Chennai', temperature: 35, condition: 'Sunny', humidity: 60 },
    { city: 'Mumbai', temperature: 28, condition: 'Cloudy', humidity: 70 },
    { city: 'Delhi', temperature: 32, condition: 'Hazy', humidity: 50 },
    { city: 'Bangalore', temperature: 25, condition: 'Rainy', humidity: 80 },
  ];

  return (
    <div>
      <h1>City Weather Dashboard</h1>
      <Dashboard weatherData={weatherData} />
    </div>
  );
};

export default App;