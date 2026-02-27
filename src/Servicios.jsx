import { useNavigate } from 'react-router-dom';

function Servicios() {
  const navigate = useNavigate();

  return (
    <div>
      <h1>Servicios</h1>
      <p>Aquí están los servicios que necesites!</p>
      <button onClick={() => navigate('/')}>
        Volver al Dashboard
      </button>
    </div>
  );
}

export default Servicios;