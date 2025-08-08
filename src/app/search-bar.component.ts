import { Component, ChangeDetectionStrategy, Output, EventEmitter, OnDestroy, OnInit } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { Subject, takeUntil } from 'rxjs';
import { debounceTime, distinctUntilChanged } from 'rxjs/operators';

@Component({
  selector: 'app-search-bar',
  standalone: true,
  imports: [ReactiveFormsModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="search-container">
      <div class="search-input-wrapper">
        <input
          type="search"
          [formControl]="searchControl"
          placeholder="Search TV shows..."
          class="search-input"
          aria-label="Search TV shows"
          autocomplete="off"
        />
        <div class="search-icon" aria-hidden="true">🔍</div>
      </div>
    </div>
  `,
  styles: [`
    .search-container {
      width: 100%;
      max-width: 600px;
      margin: 0 auto 2rem auto;
    }

    .search-input-wrapper {
      position: relative;
      display: flex;
      align-items: center;
    }

    .search-input {
      width: 100%;
      padding: 1rem 3rem 1rem 1rem;
      font-size: 1rem;
      border: 2px solid #e0e0e0;
      border-radius: 25px;
      outline: none;
      transition: border-color 0.3s ease, box-shadow 0.3s ease;
      background: white;
    }

    .search-input:focus {
      border-color: #007bff;
      box-shadow: 0 0 0 3px rgba(0, 123, 255, 0.1);
    }

    .search-input::placeholder {
      color: #999;
    }

    .search-icon {
      position: absolute;
      right: 1rem;
      font-size: 1.2rem;
      color: #666;
      pointer-events: none;
    }

    @media (max-width: 768px) {
      .search-container {
        margin-bottom: 1.5rem;
      }
      
      .search-input {
        padding: 0.875rem 2.5rem 0.875rem 0.875rem;
        font-size: 0.9rem;
      }
      
      .search-icon {
        right: 0.875rem;
        font-size: 1rem;
      }
    }
  `]
})
export class SearchBarComponent implements OnInit, OnDestroy {
  @Output() searchQuery = new EventEmitter<string>();

  searchControl = new FormControl('');
  private destroy$ = new Subject<void>();

  ngOnInit(): void {
    this.searchControl.valueChanges
      .pipe(
        debounceTime(300),
        distinctUntilChanged(),
        takeUntil(this.destroy$)
      )
      .subscribe(query => {
        this.searchQuery.emit(query || '');
      });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}

