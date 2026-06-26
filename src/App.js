import PlayersList from "./Playeslist";

function App() {
  return (
    <div>
      <h1
        style={{
          textAlign: "center",
          margin: "20px",
          color: "#0d6efd",
        }}
      >
        FIFA Players Cards
      </h1>

      <PlayersList  />
    </div>
  );
}

export default App;