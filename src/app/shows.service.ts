import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, combineLatest, of } from 'rxjs';
import { map, switchMap, catchError, debounceTime, distinctUntilChanged, shareReplay } from 'rxjs/operators';
import { TvMazeApiService } from './tvmaze-api.service';
import { Show, ShowSearchResult, ShowWithActors } from './show.model';

export interface ShowsState {
  shows: ShowWithActors[];
  loading: boolean;
  error: string | null;
  currentPage: number;
  hasMorePages: boolean;
  searchQuery: string;
  isSearchMode: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class ShowsService {
  private readonly initialState: ShowsState = {
    shows: [],
    loading: false,
    error: null,
    currentPage: 0,
    hasMorePages: true,
    searchQuery: '',
    isSearchMode: false
  };

  private stateSubject = new BehaviorSubject<ShowsState>(this.initialState);
  public state$ = this.stateSubject.asObservable();

  constructor(private tvMazeApi: TvMazeApiService) {}

  /**
   * Get current state
   */
  get currentState(): ShowsState {
    return this.stateSubject.value;
  }

  /**
   * Load shows for a specific page with pagination (100 shows per page)
   * @param page Page number
   * @param append Whether to append to existing shows or replace
   */
  loadShows(page: number = 0, append: boolean = false): void {
    this.updateState({
      loading: true,
      error: null,
      currentPage: page
    });

    this.tvMazeApi.getAllShows(page).pipe(
      switchMap(shows => this.enrichShowsWithCast(shows)),
      catchError(error => {
        this.updateState({
          loading: false,
          error: error.message || 'Failed to load shows'
        });
        return of([]);
      })
    ).subscribe(enrichedShows => {
      // Limit to 100 shows per page for pagination
      const showsForPage = enrichedShows.slice(0, 100);
      const currentShows = append ? this.currentState.shows : [];
      const hasMorePages = enrichedShows.length > 100; // Check if there are more shows available

      this.updateState({
        shows: [...currentShows, ...showsForPage],
        loading: false,
        hasMorePages,
        isSearchMode: false
      });
    });
  }

  /**
   * Search shows by query with debouncing
   * @param query Search query
   */
  searchShows(query: string): void {
    if (!query.trim()) {
      this.loadShows(0, false);
      return;
    }

    this.updateState({
      loading: true,
      error: null,
      searchQuery: query,
      isSearchMode: true
    });

    this.tvMazeApi.searchShows(query).pipe(
      map(results => results.map(result => result.show)),
      switchMap(shows => this.enrichShowsWithCast(shows)),
      catchError(error => {
        this.updateState({
          loading: false,
          error: error.message || 'Failed to search shows'
        });
        return of([]);
      })
    ).subscribe(enrichedShows => {
      this.updateState({
        shows: enrichedShows,
        loading: false,
        hasMorePages: false
      });
    });
  }

  /**
   * Load more shows (pagination)
   */
  loadMoreShows(): void {
    if (this.currentState.isSearchMode || !this.currentState.hasMorePages || this.currentState.loading) {
      return;
    }

    this.loadShows(this.currentState.currentPage + 1, true);
  }

  /**
   * Reset state to initial values
   */
  resetState(): void {
    this.stateSubject.next(this.initialState);
  }

  /**
   * Enrich shows with cast information
   * @param shows Array of shows
   * @returns Observable of enriched shows
   */
  private enrichShowsWithCast(shows: Show[]): Observable<ShowWithActors[]> {
    if (shows.length === 0) {
      return of([]);
    }

    const enrichedShows$ = shows.map(show => 
      this.tvMazeApi.getShowCast(show.id).pipe(
        map(cast => ({
          id: show.id,
          name: show.name,
          image: show.image,
          summary: show.summary,
          genres: show.genres,
          rating: show.rating,
          actors: cast.slice(0, 5).map(member => member.person.name) // Limit to first 5 actors
        } as ShowWithActors)),
        catchError(() => of({
          id: show.id,
          name: show.name,
          image: show.image,
          summary: show.summary,
          genres: show.genres,
          rating: show.rating,
          actors: []
        } as ShowWithActors))
      )
    );

    return combineLatest(enrichedShows$).pipe(
      shareReplay(1)
    );
  }

  /**
   * Update state with partial state object
   * @param partialState Partial state to merge
   */
  private updateState(partialState: Partial<ShowsState>): void {
    this.stateSubject.next({
      ...this.currentState,
      ...partialState
    });
  }
}

