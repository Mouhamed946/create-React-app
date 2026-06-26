import Player from "./Player";
import Players1 from "./Joueur";


function PlayersList() {
    console.log(Players1);
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        flexWrap: "wrap",
        marginTop: "30px",
      }}
    >
      {Players1.map((player) => (
        <Player key={player.id} {...player} />
      ))}
    </div>
    
  );
 
}

export default PlayersList;