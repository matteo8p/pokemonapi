export type IDOrName = number | string;
export type NullableURL = string | null;

export interface NamedAPIResource {
  name: string;
  url: string;
}

export interface ListResponse<T> {
  count: number;
  next: string | null;
  previous: string | null;
  results: T[];
}

export interface PokemonAbility {
  ability: NamedAPIResource;
  is_hidden: boolean;
  slot: number;
}

export interface PokemonCries {
  latest: string;
  legacy: string;
}

export interface PokemonGameIndex {
  game_index: number;
  version: NamedAPIResource;
}

export interface PokemonHeldItemVersionDetail {
  rarity: number;
  version: NamedAPIResource;
}

export interface PokemonHeldItem {
  item: NamedAPIResource;
  version_details: PokemonHeldItemVersionDetail[];
}

export interface PokemonMoveVersionGroupDetail {
  level_learned_at: number;
  move_learn_method: NamedAPIResource;
  order: number | null;
  version_group: NamedAPIResource;
}

export interface PokemonMove {
  move: NamedAPIResource;
  version_group_details: PokemonMoveVersionGroupDetail[];
}

export interface PokemonTypeSlot {
  slot: number;
  type: NamedAPIResource;
}

export interface PokemonStat {
  base_stat: number;
  effort: number;
  stat: NamedAPIResource;
}

export interface PokemonPastAbilityEntry {
  ability: NamedAPIResource | null;
  is_hidden: boolean;
  slot: number;
}

export interface PokemonPastAbility {
  generation: NamedAPIResource;
  abilities: PokemonPastAbilityEntry[];
}

export interface PokemonPastStat {
  generation: NamedAPIResource;
  stats: PokemonStat[];
}

export interface PokemonPastType {
  generation: NamedAPIResource;
  types: PokemonTypeSlot[];
}
export interface PokemonSprites {
  front_default: string;
  front_shiny: string;
  front_female: string;
  front_shiny_female: string;
  back_default: string;
  back_shiny: string;
  back_female: string;
  back_shiny_female: string;
}

export interface Pokemon {
  abilities: PokemonAbility[];
  id: number;
  base_experience: number;
  cries: PokemonCries;
  forms: NamedAPIResource[];
  game_indices: PokemonGameIndex[];
  name: string;
  order: number;
  height: number;
  held_items: PokemonHeldItem[];
  is_default: boolean;
  location_area_encounters: string;
  moves: PokemonMove[];
  past_abilities: PokemonPastAbility[];
  past_stats: PokemonPastStat[];
  past_types: PokemonPastType[];
  species: NamedAPIResource;
  sprites: PokemonSprites;
  stats: PokemonStat[];
  types: PokemonTypeSlot[];
  weight: number;
}

export interface Name {
  language: NamedAPIResource;
  name: string;
}

export interface Generation {
  abilities: NamedAPIResource[] | null;
  id: number;
  main_region: NamedAPIResource;
  moves: NamedAPIResource[];
  name: string;
  names: Name[];
  pokemon_species: NamedAPIResource[];
  types: NamedAPIResource[];
  version_groups: NamedAPIResource[];
}
