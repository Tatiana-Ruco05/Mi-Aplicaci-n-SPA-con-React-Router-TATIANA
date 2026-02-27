import { Link } from 'react-router-dom';

function Navbar() {
  return (
    <div>
      <Link to="/" style={{ marginRight: '10px' }}>Dashboard</Link>
      <Link to="/servicios" style={{ marginRight: '10px' }}>Servicios</Link>
      <Link to="/portafolio" style={{ marginRight: '10px' }}>Portafolio</Link>
      <Link to="/soporte" style={{ marginRight: '10px' }}>Soporte</Link>
    </div>
  );
}

export default Navbar;