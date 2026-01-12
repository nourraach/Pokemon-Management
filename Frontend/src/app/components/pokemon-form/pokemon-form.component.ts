import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { PokemonService } from '../../services/pokemon.service';
import { PokemonRequest } from '../../models/pokemon.model';

@Component({
  selector: 'app-pokemon-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './pokemon-form.component.html',
  styleUrls: ['./pokemon-form.component.css']
})
export class PokemonFormComponent implements OnInit {
  pokemon: PokemonRequest = {
    name: '',
    type: '',
    imageUrl: '',
    abilities: '',
    hp: 50,
    attack: 50,
    defense: 50,
    speed: 50
  };

  isEditMode = false;
  pokemonId: number | null = null;
  loading = false;
  error = '';
  selectedFile: File | null = null;
  imagePreview: string | null = null;

  pokemonTypes = [
    'Fire', 'Water', 'Grass', 'Electric', 'Ice', 'Fighting',
    'Poison', 'Ground', 'Flying', 'Psychic', 'Bug', 'Rock',
    'Ghost', 'Dragon', 'Dark', 'Steel', 'Fairy', 'Normal'
  ];

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private pokemonService: PokemonService
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.isEditMode = true;
      this.pokemonId = +id;
      this.loadPokemon(this.pokemonId);
    }
  }

  loadPokemon(id: number): void {
    this.loading = true;
    this.pokemonService.getPokemonById(id).subscribe({
      next: (data) => {
        this.pokemon = {
          name: data.name,
          type: data.type,
          imageUrl: data.imageUrl || '',
          abilities: data.abilities || '',
          hp: data.hp,
          attack: data.attack,
          defense: data.defense,
          speed: data.speed
        };
        this.loading = false;
      },
      error: (err) => {
        this.error = 'Erreur lors du chargement';
        this.loading = false;
        console.error(err);
      }
    });
  }

  onFileSelected(event: any): void {
    const file = event.target.files[0];
    if (file) {
      this.selectedFile = file;
      
      // Create preview
      const reader = new FileReader();
      reader.onload = () => {
        this.imagePreview = reader.result as string;
      };
      reader.readAsDataURL(file);
    }
  }

  onSubmit(): void {
    this.error = '';
    this.loading = true;

    if (this.isEditMode && this.pokemonId) {
      this.pokemonService.updatePokemon(this.pokemonId, this.pokemon).subscribe({
        next: (updated) => {
          if (this.selectedFile) {
            this.uploadImage(updated.id!);
          } else {
            this.router.navigate(['/pokemon', updated.id]);
          }
        },
        error: (err) => {
          this.error = err.error?.message || 'Erreur lors de la modification';
          this.loading = false;
        }
      });
    } else {
      this.pokemonService.createPokemon(this.pokemon).subscribe({
        next: (created) => {
          if (this.selectedFile) {
            this.uploadImage(created.id!);
          } else {
            this.router.navigate(['/pokemon', created.id]);
          }
        },
        error: (err) => {
          this.error = err.error?.message || 'Erreur lors de la création';
          this.loading = false;
        }
      });
    }
  }

  uploadImage(id: number): void {
    if (this.selectedFile) {
      this.pokemonService.uploadImage(id, this.selectedFile).subscribe({
        next: () => {
          this.router.navigate(['/pokemon', id]);
        },
        error: (err) => {
          console.error('Erreur upload image:', err);
          // Navigate anyway, the pokemon was created/updated
          this.router.navigate(['/pokemon', id]);
        }
      });
    }
  }

  cancel(): void {
    this.router.navigate(['/pokemons']);
  }

  removeImage(): void {
    this.selectedFile = null;
    this.imagePreview = null;
  }
}
