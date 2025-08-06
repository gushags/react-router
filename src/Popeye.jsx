// Popeye.jsx

import { Link } from 'react-router-dom';

const Popeye = () => {
  return (
    <>
      <p>Hi, I am Popeye! I love to eat Spinach!</p>
      <Link to='/'>Click here to go back</Link>
      <p></p>
      <Link to='/profile/spinach'>Or go to spinach</Link>
    </>
  );
};

export default Popeye;
