import { describe, expect, it } from "vitest";
import { PokemonClient } from "../../src";

describe("PokemonClient test", () => {
  const client = new PokemonClient();

  it("getPokemonByName", async () => {
    const pokemon = await client.getPokemonByName("pikachu");
    expect(pokemon.name).toBe("pikachu");
    expect(pokemon.id).toBeGreaterThan(0);
  });

  it("getGenerationById", async () => {
    const generation = await client.getGenerationById(1);
    expect(generation.id).toBe(1);
  });


  it("getGenerationByName", async () => {
    const generation = await client.getGenerationByName("generation-i");
    expect(generation.id).toBe(1);
  });

  it("listPokemon", async () => {
    const pokemon = await client.listPokemon();
    expect(pokemon.count).toBeGreaterThan(0);
  });

  it("listGenerations", async () => {
    const generations = await client.listGenerations();
    expect(generations.count).toBeGreaterThan(0);
  });

  it("listGenerationsWithLimitAndOffset", async () => {
    const generations = await client.listGenerations({ limit: 2, offset: 0 });
    const generationsWithOffset = await client.listGenerations({ limit: 2, offset: 2 });
    expect(generations.results.length).toBe(2);
    expect(generationsWithOffset.results.length).toBe(2);
  });

  it("listPokemonWithLimitAndOffset", async () => {
    const pokemon = await client.listPokemon({ limit: 10, offset: 0 });
    const pokemonWithOffset = await client.listPokemon({ limit: 10, offset: 10 });
    expect(pokemon.results.length).toBe(10);
    expect(pokemonWithOffset.results.length).toBe(10);
  });

  it("getPokemonByName error message includes 404", async () => {
    let message = "";
    try {
      await client.getPokemonByName("matthew");
    } catch (error) {
      message = error instanceof Error ? error.message : String(error);
    }

    expect(message).toContain("Failed to fetch pokemon by name (matthew)");
    expect(message).toContain("PokeAPI request failed (404)");
  });

  it("getGenerationById error message includes 404", async () => {
    let message = "";
    try {
      await client.getGenerationById(9999);
    } catch (error) {
      message = error instanceof Error ? error.message : String(error);
    }

    expect(message).toContain("Failed to fetch generation by id (9999)");
    expect(message).toContain("PokeAPI request failed (404)");
  });
});
