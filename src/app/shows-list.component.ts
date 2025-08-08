import { Component, ChangeDetectionStrategy, OnInit, OnDestroy, ChangeDetectorRef } from '@angular/core';
import { NgIf, NgFor } from '@angular/common';
import { Subject, takeUntil } from 'rxjs';
import { ShowsService, ShowsState } from './shows.service';
import { ShowCardComponent } from './show-card.component';
import { SearchBarComponent } from './search-bar.component';
import { LoadingSpinnerComponent } from './loading-spinner.component';
import { ErrorMessageComponent } from './error-message.component';

@Component({
  selector: 'app-shows-list',
  standalone: true,
  imports: [
    NgIf, 
    NgFor,
    ShowCardComponent,
    SearchBarComponent,
    LoadingSpinnerComponent,
    ErrorMessageComponent
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="shows-container">
      <header class="shows-header">
        <h1>TV Shows Database</h1>
        <p class="shows-subtitle">Discover your next favorite show</p>
        
        <app-search-bar 
          (searchQuery)="onSearchQuery($event)"
          aria-label="Search for TV shows">
        </app-search-bar>
      </header>

      <main class="shows-content">
        <app-error-message 
          *ngIf="state.error" 
          [message]="state.error">
        </app-error-message>

        <div *ngIf="state.loading && state.shows.length === 0" class="initial-loading">
          <app-loading-spinner></app-loading-spinner>
        </div>

        <div *ngIf="!state.loading && state.shows.length === 0 && !state.error" class="no-results">
          <div class="no-results-icon">📺</div>
          <h2>No shows found</h2>
          <p *ngIf="state.isSearchMode">Try adjusting your search terms</p>
          <p *ngIf="!state.isSearchMode">Unable to load shows at this time</p>
        </div>

        <div *ngIf="state.shows.length > 0" class="shows-grid-container">
          <div class="shows-grid">
            <app-show-card 
              *ngFor="let show of state.shows; trackBy: trackByShowId"
              [show]="show"
              class="show-item">
            </app-show-card>
          </div>

          <div *ngIf="state.loading && state.shows.length > 0" class="load-more-spinner">
            <app-loading-spinner></app-loading-spinner>
          </div>

          <div *ngIf="!state.loading && state.hasMorePages && !state.isSearchMode" class="pagination-container">
            <button 
              (click)="loadMore()"
              class="load-more-btn"
              type="button"
              aria-label="Load next 100 shows">
              Load Next 100 Shows
            </button>
            <div class="pagination-info">
              Showing {{ state.shows.length }} shows
            </div>
            <button 
              (click)="resetShows()"
              class="reset-btn"
              type="button"
              aria-label="Reset to first 100 shows">
              Reset to First 100
            </button>
          </div>
        </div>
      </main>
    </div>
  `,
  styles: [`
    .shows-container {
      min-height: 100vh;
      background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
      padding: 2rem 1rem;
    }

    .shows-header {
      text-align: center;
      margin-bottom: 2rem;
    }

    .shows-header h1 {
      margin: 0 0 0.5rem 0;
      font-size: 2.5rem;
      font-weight: 700;
      color: #333;
      text-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
    }

    .shows-subtitle {
      margin: 0 0 2rem 0;
      font-size: 1.1rem;
      color: #666;
      font-weight: 300;
    }

    .shows-content {
      max-width: 1400px;
      margin: 0 auto;
    }

    .initial-loading {
      display: flex;
      justify-content: center;
      align-items: center;
      min-height: 400px;
    }

    .no-results {
      text-align: center;
      padding: 4rem 2rem;
      color: #666;
    }

    .no-results-icon {
      font-size: 4rem;
      margin-bottom: 1rem;
    }

    .no-results h2 {
      margin: 0 0 1rem 0;
      font-size: 1.5rem;
      color: #555;
    }

    .no-results p {
      margin: 0;
      font-size: 1rem;
    }

    .shows-grid-container {
      position: relative;
    }



    .shows-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
      gap: 0;
      padding: 2rem;
    }

    .show-item {
      height: 500px;
      margin: 2rem 0.5rem;
    }

    .load-more-spinner {
      display: flex;
      justify-content: center;
      padding: 2rem;
    }

    .load-more-btn {
      display: block;
      margin: 2rem auto;
      padding: 1rem 2rem;
      background: #007bff;
      color: white;
      border: none;
      border-radius: 25px;
      font-size: 1rem;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.3s ease;
      box-shadow: 0 4px 12px rgba(0, 123, 255, 0.3);
    }

    .load-more-btn:hover {
      background: #0056b3;
      transform: translateY(-2px);
      box-shadow: 0 6px 16px rgba(0, 123, 255, 0.4);
    }

    .load-more-btn:active {
      transform: translateY(0);
    }

    .load-more-btn:focus {
      outline: none;
      box-shadow: 0 0 0 3px rgba(0, 123, 255, 0.3);
    }

    .pagination-container {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 1rem;
      margin: 2rem 0;
    }

    .pagination-info {
      font-size: 0.9rem;
      color: #666;
      font-weight: 500;
    }

    .reset-btn {
      padding: 0.5rem 1rem;
      background: #6c757d;
      color: white;
      border: none;
      border-radius: 20px;
      font-size: 0.9rem;
      font-weight: 500;
      cursor: pointer;
      transition: all 0.3s ease;
      box-shadow: 0 2px 8px rgba(108, 117, 125, 0.3);
    }

    .reset-btn:hover {
      background: #545b62;
      transform: translateY(-1px);
      box-shadow: 0 4px 12px rgba(108, 117, 125, 0.4);
    }

    .reset-btn:focus {
      outline: none;
      box-shadow: 0 0 0 3px rgba(108, 117, 125, 0.3);
    }

    @media (max-width: 768px) {
      .shows-container {
        padding: 1rem 0.5rem;
      }

      .shows-header h1 {
        font-size: 2rem;
      }

      .shows-subtitle {
        font-size: 1rem;
      }

      .shows-grid {
        grid-template-columns: 1fr;
        gap: 1.5rem;
        padding: 0.5rem;
      }



      .show-item {
        height: 400px;
      }
    }

    @media (max-width: 480px) {
      .shows-header h1 {
        font-size: 1.75rem;
      }

      .no-results {
        padding: 2rem 1rem;
      }

      .no-results-icon {
        font-size: 3rem;
      }
    }
  `]
})
export class ShowsListComponent implements OnInit, OnDestroy {
  state: ShowsState = {
    shows: [],
    loading: false,
    error: null,
    currentPage: 0,
    hasMorePages: true,
    searchQuery: '',
    isSearchMode: false
  };

  private destroy$ = new Subject<void>();

  constructor(
    private showsService: ShowsService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    // Subscribe to state changes
    this.showsService.state$
      .pipe(takeUntil(this.destroy$))
      .subscribe(state => {
        this.state = state;
        this.cdr.markForCheck();
      });

    // Load initial shows
    this.showsService.loadShows(0);
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  onSearchQuery(query: string): void {
    this.showsService.searchShows(query);
  }

  loadMore(): void {
    this.showsService.loadMoreShows();
  }

  resetShows(): void {
    this.showsService.resetState();
    this.showsService.loadShows(0, false);
  }



  trackByShowId(index: number, show: any): number {
    return show.id;
  }
}

