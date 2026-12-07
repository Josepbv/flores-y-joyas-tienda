import { useParams } from 'react-router-dom';

function ProductoPage() {
  const { id } = useParams();
  return <h1>Producto: {id}</h1>;
}

export default ProductoPage;