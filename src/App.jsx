import Layout from "./components/Layout";
import Card from "./components/Card";
import Boton from "./components/Boton";

function App() {
  return (
    <Layout>
      <Card>
        <h2>Producto 1</h2>
        <p>Este es un producto de ejemplo.</p>
        <Boton texto="Comprar" color="green" />
      </Card>

      <Card>
        <h2>Producto 2</h2>
        <p>Otro producto diferente.</p>
        <Boton texto="Agregar al carrito" color="blue" />
      </Card>
    </Layout>
  );
}

export default App;