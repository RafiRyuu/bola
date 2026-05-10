import React from 'react';
import Hero from '../components/Hero';
import LiveScores from '../components/LiveScores';
import Standings from '../components/Standings';

const Home = () => {
  return (
    <>
      <Hero />
      <LiveScores />
      <Standings />
    </>
  );
};

export default Home;
