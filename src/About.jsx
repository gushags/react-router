// About.jsx

import { Link } from 'react-router-dom';

const About = () => {
  return (
    <div>
      <h1>About the React Router</h1>
      <p>
        This is the about page. It features a lot of lorem ipsum curabitur
        blandit tempus ardua ridiculus sed magna. Quo usque tandem abutere,
        Catilina, patientia nostra? Gallia est omnis divisa in partes tres,
        quarum.
      </p>
      <Link to='/'>Go home by clicking here.</Link>
    </div>
  );
};

export default About;
