export interface Pokemon {
  id?: number;
  name: string;
  type: string;
  imageUrl?: string;
  imagePath?: string;
  abilities?: string;
  hp: number;
  attack: number;
  defense: number;
  speed: number;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface PokemonRequest {
  name: string;
  type: string;
  imageUrl?: string;
  abilities?: string;
  hp: number;
  attack: number;
  defense: number;
  speed: number;
}