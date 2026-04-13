# Pokemon SDK 

A lightweight TypeScript SDK for the PokeAPI v2. Currently supports `pokemon` and `generation` endpoints.
- List all pokemon 
- Get a specific pokemon with pagination 
- List all generations 
- Get a specific generation with pagination 

## Quick start 
Install the SDK via npm. (not actually on npm for demo purposes)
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

const allPokemon = await client.listPokemon(); // lists all pokemon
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

const allGenerations = await client.listGenerations(); // list all generations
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

## Testing 
Our tests are written in Vitest. To run all integration tests, run the command in terminal: 

```
npm run test
```

## Design Decisions
### Type safety 
When it comes to creating a Typescript SDK, I wanted everything to be type safe. This meant that every function return value must have a set type. There's a lot of types and data to pull from, but I found a site that provides these types [here](https://pokenode-ts.vercel.app/).

I'm also exporting all of the types so that they're usable to developers using our SDK. 

### Function design 
When I first built the SDK, I only started off with two endpoints `/pokemon` and `/generation`. However, each API endpoint could also list all pokemon / generations, or only fetch a single one. 

For each endpoint, I then split it to `/list` and `/get` categories too. I then had four different functions in my SDK. 

However, for each SDK, it could also be split into `byName` or `byId`, as we could pass in different results. Functions should be explicit in what they do, and do that one thing well. I wanted function names to be very specific, such as `getPokemonById`, which simply takes in a single ID. 

That's how we ended up with 6 different functions. 

### Error handling 
Two things come in mind with error handling: 
1. I want exceptions to happen, our SDK to actually throw an error 
2. I want it to be human readable. 

In our error message, we wrap our error message with a human readable wrapper, and then we dump the raw error messages from the API into the message. The end result, our SDK users get explicit exceptions with clear error messages. 

## License

MIT
