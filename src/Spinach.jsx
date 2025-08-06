// Spinach.jsx

import { Link } from 'react-router-dom';

const Spinach = () => {
  return (
    <>
      <p>Hi, I am Spinach! Popeye loves to eat me!</p>
      <Link to='/'>Click here to go back</Link>
      <p></p>
      <Link to='/profile/popeye'>Or go to popeye</Link>
    </>
  );
};

export default Spinach;
