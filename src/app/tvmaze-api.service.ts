import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import { Show, ShowSearchResult, CastMember } from './show.model';

@Injectable({
  providedIn: 'root'
})
export class TvMazeApiService {
  private readonly baseUrl = 'https://api.tvmaze.com';

  constructor(private http: HttpClient) {}

  /**
   * Get all shows with pagination
   * @param page Page number (0-based)
   * @returns Observable of shows array
   */
  getAllShows(page: number = 0): Observable<Show[]> {
    const params = new HttpParams().set('page', page.toString());
    
    return this.http.get<Show[]>(`${this.baseUrl}/shows`, { params })
      .pipe(
        catchError(this.handleError)
      );
  }

  /**
   * Search shows by name
   * @param query Search query
   * @returns Observable of search results
   */
  searchShows(query: string): Observable<ShowSearchResult[]> {
    if (!query.trim()) {
      return throwError(() => new Error('Search query cannot be empty'));
    }

    const params = new HttpParams().set('q', query.trim());
    
    return this.http.get<ShowSearchResult[]>(`${this.baseUrl}/search/shows`, { params })
      .pipe(
        catchError(this.handleError)
      );
  }

  /**
   * Get cast members for a specific show
   * @param showId Show ID
   * @returns Observable of cast members
   */
  getShowCast(showId: number): Observable<CastMember[]> {
    return this.http.get<CastMember[]>(`${this.baseUrl}/shows/${showId}/cast`)
      .pipe(
        catchError(this.handleError)
      );
  }

  /**
   * Get a single show by ID
   * @param showId Show ID
   * @returns Observable of show
   */
  getShow(showId: number): Observable<Show> {
    return this.http.get<Show>(`${this.baseUrl}/shows/${showId}`)
      .pipe(
        catchError(this.handleError)
      );
  }

  /**
   * Handle HTTP errors
   * @param error HTTP error response
   * @returns Observable error
   */
  private handleError(error: any): Observable<never> {
    let errorMessage = 'An unknown error occurred';
    
    if (error.error instanceof ErrorEvent) {
      // Client-side error
      errorMessage = `Error: ${error.error.message}`;
    } else {
      // Server-side error
      errorMessage = `Error Code: ${error.status}\nMessage: ${error.message}`;
    }
    
    console.error('TVMaze API Error:', errorMessage);
    return throwError(() => new Error(errorMessage));
  }
}

