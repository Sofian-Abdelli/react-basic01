interface Pokemon {
  name: string;
  imgSrc?: string;
}

interface NavBarProps {
  setPokemonName: (name: string) => void;
  pokemonList: Pokemon[];
}

function NavBar(props : NavBarProps) {
    const pokemonList = props.pokemonList
    const setPokemonName = props.setPokemonName
    
  return (
    <nav>
      {pokemonList.map((pokemon) => (
        <button
          key={pokemon.name}
          type="button"
          onClick={() => {setPokemonName(pokemon.name);
            if (pokemon.name === "pikachu"){
              alert("pika pikachu !!!");
            }
          }}
        >
          {pokemon.name}
        </button>
      ))}
    </nav>
  );
}

export default NavBar;