import Card from "react-bootstrap/Card";
import Button from "react-bootstrap/Button";
import PropTypes from "prop-types";

function Player({
  name,
  team,
  nationality,
  jerseyNumber,
  age,
  image,}) {
  return (
    <Card
      style={{
        width: "18rem",
        margin: "20px",
        textAlign: "center",
        boxShadow: "0 5px 15px rgba(0,0,0,0.2)",
        borderRadius: "15px",
      }}
    >
     <Card.Img
  variant="top"
  src={image}
  style={{
    height: "300px",
    objectFit: "cover",
  }}
/>

      <Card.Body>
        <Card.Title>{name}</Card.Title>

        <Card.Text>
          <strong>Équipe :</strong> {team}
          <br />
          <strong>Nationalité :</strong> {nationality}
          <br />
          <strong>Numéro :</strong> {jerseyNumber}
          <br />
          <strong>Âge :</strong> {age}
        </Card.Text>

        <Button variant="primary">Voir le joueur</Button>
      </Card.Body>
    </Card>
  );
}



Player.propTypes = {
  name: PropTypes.string,
  team: PropTypes.string,
  nationality: PropTypes.string,
  jerseyNumber: PropTypes.number,
  age: PropTypes.number,
  image: PropTypes.string,
};

export default Player;