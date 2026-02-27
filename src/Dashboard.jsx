import { useNavigate } from 'react-router-dom';

function Dashboard() {
  const navigate = useNavigate();

  return (
    <div>
      <h1>Dashboard</h1>
      <p>Bienvenidos a mi proyecto..</p>
      <button onClick={() => navigate('/servicios')}>
        ir a servidor
      </button>
    </div>
  );
}

export default Dashboard;