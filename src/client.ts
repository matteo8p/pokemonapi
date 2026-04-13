import { Generation, ListResponse, NamedAPIResource, Pokemon } from "./types";

export class PokemonClient {
  async listGenerations(params: { limit?: number; offset?: number } = {}): Promise<ListResponse<NamedAPIResource>> {
    try {
      const url = new URL("https://pokeapi.co/api/v2/generation/");
      if (typeof params.limit === "number") url.searchParams.set("limit", String(params.limit));
      if (typeof params.offset === "number") url.searchParams.set("offset", String(params.offset));

      const response = await fetch(url);
      if (!response.ok) {
        throw new Error(`PokeAPI request failed (${response.status}) for generation list`);
      }
      return (await response.json()) as ListResponse<NamedAPIResource>;
    } catch (error) {
      throw new Error(`Failed to list generations: ${String(error)}`);
    }
  }

  private async getGeneration(idOrName: number | string): Promise<Generation> {
    try {
      const response = await fetch(`https://pokeapi.co/api/v2/generation/${idOrName}/`);
      if (!response.ok) {
        throw new Error(`PokeAPI request failed (${response.status}) for generation/${idOrName}`);
      }
      return (await response.json()) as Generation;
    } catch (error) {
      throw new Error(`Failed to fetch generation (${idOrName}): ${String(error)}`);
    }
  }

  async getGenerationById(id: number): Promise<Generation> {
    try {
      return await this.getGeneration(id);
    } catch (error) {
      throw new Error(`Failed to fetch generation by id (${id}): ${String(error)}`);
    }
  }

  async getGenerationByName(name: string): Promise<Generation> {
    try {
      return await this.getGeneration(name);
    } catch (error) {
      throw new Error(`Failed to fetch generation by name (${name}): ${String(error)}`);
    }
  }

  async listPokemon(params: { limit?: number; offset?: number } = {}): Promise<ListResponse<NamedAPIResource>> {
    try {
      const url = new URL("https://pokeapi.co/api/v2/pokemon/");
      if (typeof params.limit === "number") url.searchParams.set("limit", String(params.limit));
      if (typeof params.offset === "number") url.searchParams.set("offset", String(params.offset));

      const response = await fetch(url);
      if (!response.ok) {
        throw new Error(`PokeAPI request failed (${response.status}) for pokemon list`);
      }
      return (await response.json()) as ListResponse<NamedAPIResource>;
    } catch (error) {
      throw new Error(`Failed to list pokemon: ${String(error)}`);
    }
  }

  private async getPokemon(idOrName: number | string): Promise<Pokemon> {
    try {
      const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${idOrName}/`);
      if (!response.ok) {
        throw new Error(`PokeAPI request failed (${response.status}) for pokemon/${idOrName}`);
      }
      return (await response.json()) as Pokemon;
    } catch (error) {
      throw new Error(`Failed to fetch pokemon (${idOrName}): ${String(error)}`);
    }
  }

  async getPokemonById(id: number): Promise<Pokemon> {
    try {
      return await this.getPokemon(id);
    } catch (error) {
      throw new Error(`Failed to fetch pokemon by id (${id}): ${String(error)}`);
    }
  }

  async getPokemonByName(name: string): Promise<Pokemon> {
    try {
      return await this.getPokemon(name);
    } catch (error) {
      throw new Error(`Failed to fetch pokemon by name (${name}): ${String(error)}`);
    }
  }
}
