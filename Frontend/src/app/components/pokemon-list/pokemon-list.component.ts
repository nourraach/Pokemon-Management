import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { PokemonService } from '../../services/pokemon.service';
import { AuthService } from '../../services/auth.service';
import { Pokemon } from '../../models/pokemon.model';
import { environment } from '../../../environments/environment';

@Component({
  selector: 'app-pokemon-list',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './pokemon-list.component.html',
  styleUrls: ['./pokemon-list.component.css']
})
export class PokemonListComponent implements OnInit {
  pokemons: Pokemon[] = [];
  filteredPokemons: Pokemon[] = [];
  searchTerm = '';
  selectedType = '';
  sortOrder = 'desc';
  isLoggedIn = false;
  loading = true;
  error = '';

  pokemonTypes = [
    'Fire', 'Water', 'Grass', 'Electric', 'Ice', 'Fighting',
    'Poison', 'Ground', 'Flying', 'Psychic', 'Bug', 'Rock',
    'Ghost', 'Dragon', 'Dark', 'Steel', 'Fairy', 'Normal'
  ];

  constructor(
    private pokemonService: PokemonService,
    private authService: AuthService
  ) {}

  ngOnInit(): void {
    this.loadPokemons();
    this.authService.isLoggedIn$.subscribe(loggedIn => {
      this.isLoggedIn = loggedIn;
    });
  }

  loadPokemons(): void {
    this.loading = true;
    this.pokemonService.getAllPokemons().subscribe({
      next: (data) => {
        this.pokemons = data;
        this.filteredPokemons = data;
        this.loading = false;
      },
      error: (err) => {
        this.error = 'Erreur lors du chargement des pokémons';
        this.loading = false;
        console.error(err);
      }
    });
  }

  filterByType(): void {
    if (this.selectedType) {
      this.pokemonService.getPokemonsByType(this.selectedType).subscribe({
        next: (data) => {
          this.filteredPokemons = data;
        },
        error: (err) => console.error(err)
      });
    } else {
      this.filteredPokemons = this.pokemons;
    }
  }

  searchPokemons(): void {
    if (this.searchTerm.trim()) {
      this.pokemonService.searchPokemons(this.searchTerm).subscribe({
        next: (data) => {
          this.filteredPokemons = data;
        },
        error: (err) => console.error(err)
      });
    } else {
      this.filteredPokemons = this.pokemons;
    }
  }

  sortByDate(): void {
    this.pokemonService.getPokemonsSorted(this.sortOrder).subscribe({
      next: (data) => {
        this.filteredPokemons = data;
      },
      error: (err) => console.error(err)
    });
  }

  deletePokemon(id: number, name: string): void {
    if (confirm(`Voulez-vous vraiment supprimer ${name} ?`)) {
      this.pokemonService.deletePokemon(id).subscribe({
        next: () => {
          this.pokemons = this.pokemons.filter(p => p.id !== id);
          this.filteredPokemons = this.filteredPokemons.filter(p => p.id !== id);
        },
        error: (err) => {
          alert('Erreur lors de la suppression');
          console.error(err);
        }
      });
    }
  }

  resetFilters(): void {
    this.searchTerm = '';
    this.selectedType = '';
    this.sortOrder = 'desc';
    this.filteredPokemons = this.pokemons;
  }

  getImageUrl(pokemon: Pokemon): string {
    if (pokemon.imagePath) {
      // Remove /api from the base URL for image paths
      const baseUrl = environment.apiUrl.replace('/api', '');
      return `${baseUrl}${pokemon.imagePath}`;
    }
    return pokemon.imageUrl || 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/0.png';
  }
}
