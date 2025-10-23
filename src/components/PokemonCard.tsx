interface PokemonCardProps {
 pokemon: {
  name: string;
  type?: string;
  imgSrc?: string;
  },
 }
 
function PokemonCard(props: PokemonCardProps) {
  return (
    <figure>
      {props.pokemon.imgSrc != null ? (
        <img src={props.pokemon.imgSrc} alt={props.pokemon.name} />
      ) : (
        <p>???</p>
      )}

      <figcaption>{props.pokemon.name}</figcaption>
    </figure>
  );
}

export default PokemonCard;