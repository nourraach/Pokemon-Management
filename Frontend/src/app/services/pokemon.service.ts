import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Pokemon, PokemonRequest } from '../models/pokemon.model';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class PokemonService {
  private apiUrl = `${environment.apiUrl}/pokemons`;

  constructor(private http: HttpClient) {}

  getAllPokemons(): Observable<Pokemon[]> {
    return this.http.get<Pokemon[]>(this.apiUrl);
  }

  getPokemonById(id: number): Observable<Pokemon> {
    return this.http.get<Pokemon>(`${this.apiUrl}/${id}`);
  }

  getPokemonByName(name: string): Observable<Pokemon> {
    return this.http.get<Pokemon>(`${this.apiUrl}/name/${name}`);
  }

  createPokemon(pokemon: PokemonRequest): Observable<Pokemon> {
    return this.http.post<Pokemon>(this.apiUrl, pokemon);
  }

  updatePokemon(id: number, pokemon: PokemonRequest): Observable<Pokemon> {
    return this.http.put<Pokemon>(`${this.apiUrl}/${id}`, pokemon);
  }

  deletePokemon(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }

  deletePokemonByName(name: string): Observable<any> {
    return this.http.delete(`${this.apiUrl}/name/${name}`);
  }

  getPokemonsByType(type: string): Observable<Pokemon[]> {
    return this.http.get<Pokemon[]>(`${this.apiUrl}/type/${type}`);
  }

  searchPokemons(name: string): Observable<Pokemon[]> {
    return this.http.get<Pokemon[]>(`${this.apiUrl}/search`, {
      params: new HttpParams().set('name', name)
    });
  }

  getPokemonsSorted(order: string = 'desc'): Observable<Pokemon[]> {
    return this.http.get<Pokemon[]>(`${this.apiUrl}/sorted/${order}`);
  }

  uploadImage(id: number, file: File): Observable<Pokemon> {
    const formData = new FormData();
    formData.append('file', file);
    return this.http.post<Pokemon>(`${this.apiUrl}/${id}/upload-image`, formData);
  }
}