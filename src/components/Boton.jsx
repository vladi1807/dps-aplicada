function Boton({ texto, color }) {
  return (
    <button style={{
      backgroundColor: color,
      color: "white",
      padding: "10px",
      border: "none",
      borderRadius: "5px",
      cursor: "pointer"
    }}>
      {texto}
    </button>
  );
}

export default Boton;