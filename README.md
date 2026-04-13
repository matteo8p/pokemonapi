# Pokemon SDK 

A lightweight TypeScript SDK for the PokeAPI v2. Currently supports `pokemon` and `generation` endpoints.
- List all pokemon 
- Get a specific pokemon with pagination 
- List all generations 
- Get a specific generation with pagination 

## Quick start 
Install the SDK via npm. 
```
npm install @matteo8p/pokemonsdk
```

Then try fetching Pikachu!

```typescript
import { PokemonClient } from "@matteo8p/pokemonsdk";

const client = new PokemonClient();
const pikachu = await client.getPokemonByName("pikachu"); // Data for Pikachu
```

## Usage

All API calls go through `PokemonClient`. All inputs and responses are type safe. 

### `listPokemon()`

Fetches a page of Pokemon from the index. You can pass `limit` and `offset` to paginate through the list. Limit is max number of items shown. Offset is used to skip through the list.

```typescript
import { PokemonClient } from "@matteo8p/pokemonsdk";

const client = new PokemonClient();

const allPokemon = await client.listPokemon();
const pageThree = await client.listPokemon({ limit: 20, offset: 40 });
```

`GET https://pokeapi.co/api/v2/pokemon/`

### `getPokemonById()`

Loads one Pokémon by its numeric id (for example `25` for Pikachu).

```typescript
import { PokemonClient } from "@matteo8p/pokemonsdk";

const client = new PokemonClient();
const pokemon = await client.getPokemonById(25);
```

`GET https://pokeapi.co/api/v2/pokemon/{id}/`

### `getPokemonByName()`

Loads one Pokémon by its name slug (for example `"pikachu"`).

```typescript
import { PokemonClient } from "@matteo8p/pokemonsdk";

const client = new PokemonClient();
const pikachu = await client.getPokemonByName("pikachu");
console.log(pikachu.id, pikachu.abilities.map((a) => a.ability.name));
```

`GET https://pokeapi.co/api/v2/pokemon/{name}/`

### `listGenerations()`

Fetches a page of generations from the index. Use `limit` and `offset` the same way as for Pokémon lists.

```typescript
import { PokemonClient } from "@matteo8p/pokemonsdk";

const client = new PokemonClient();

const allGenerations = await client.listGenerations();
const secondPage = await client.listGenerations({ limit: 5, offset: 5 });
```

`GET https://pokeapi.co/api/v2/generation/`

### `getGenerationById()`

Loads one generation by its numeric id (for example `1` for the first generation).

```typescript
import { PokemonClient } from "@matteo8p/pokemonsdk";

const client = new PokemonClient();
const gen = await client.getGenerationById(1);
```

`GET https://pokeapi.co/api/v2/generation/{id}/`

### `getGenerationByName()`

Loads one generation by its API name (for example `"generation-iv"`).

```typescript
import { PokemonClient } from "@matteo8p/pokemonsdk";

const client = new PokemonClient();
const gen = await client.getGenerationByName("generation-iv");
```

`GET https://pokeapi.co/api/v2/generation/{name}/`

## Design Decisions

## License

MIT
