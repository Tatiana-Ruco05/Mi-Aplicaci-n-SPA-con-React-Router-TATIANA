import { useParams } from 'react-router-dom';

function ProyectoDetalle() {
  const { codigo } = useParams();

  return (
    <div>
      <h1>Proyecto {codigo}</h1>
      <p>Este es el detalle del proyecto con código{codigo}</p>
    </div>
  );
}

export default ProyectoDetalle;