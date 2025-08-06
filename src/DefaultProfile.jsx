// DefaultProfile.jsx

import { Link } from 'react-router-dom';

const DefaultProfile = () => {
  return (
    <>
      <p>Oh, nothing to see here!</p>
      <Link to='/profile/popeye'>Click here for popeye</Link>
      <p></p>
      <Link to='/profile/spinach'>Or here for spinach</Link>
    </>
  );
};

export default DefaultProfile;
