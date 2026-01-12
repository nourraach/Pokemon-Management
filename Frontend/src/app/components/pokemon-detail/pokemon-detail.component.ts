import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { PokemonService } from '../../services/pokemon.service';
import { AuthService } from '../../services/auth.service';
import { Pokemon } from '../../models/pokemon.model';
import { environment } from '../../../environments/environment';

@Component({
  selector: 'app-pokemon-detail',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './pokemon-detail.component.html',
  styleUrls: ['./pokemon-detail.component.css']
})
export class PokemonDetailComponent implements OnInit {
  pokemon: Pokemon | null = null;
  loading = true;
  error = '';
  isLoggedIn = false;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private pokemonService: PokemonService,
    private authService: AuthService
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.loadPokemon(+id);
    }
    
    this.authService.isLoggedIn$.subscribe(loggedIn => {
      this.isLoggedIn = loggedIn;
    });
  }

  loadPokemon(id: number): void {
    this.pokemonService.getPokemonById(id).subscribe({
      next: (data) => {
        this.pokemon = data;
        this.loading = false;
      },
      error: (err) => {
        this.error = 'Pokémon non trouvé';
        this.loading = false;
        console.error(err);
      }
    });
  }

  deletePokemon(): void {
    if (this.pokemon && confirm(`Voulez-vous vraiment supprimer ${this.pokemon.name} ?`)) {
      this.pokemonService.deletePokemon(this.pokemon.id!).subscribe({
        next: () => {
          this.router.navigate(['/pokemons']);
        },
        error: (err) => {
          alert('Erreur lors de la suppression');
          console.error(err);
        }
      });
    }
  }

  getImageUrl(): string {
    if (!this.pokemon) return '';
    
    if (this.pokemon.imagePath) {
      const baseUrl = environment.apiUrl.replace('/api', '');
      return `${baseUrl}${this.pokemon.imagePath}`;
    }
    return this.pokemon.imageUrl || 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/0.png';
  }

  goBack(): void {
    this.router.navigate(['/pokemons']);
  }
}
