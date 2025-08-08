import { Component, ChangeDetectionStrategy, Input } from '@angular/core';
import { NgIf, NgFor } from '@angular/common';
import { ShowWithActors } from './show.model';

@Component({
  selector: 'app-show-card',
  standalone: true,
  imports: [NgIf, NgFor],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <article class="show-card" [attr.aria-label]="'Show: ' + show.name">
      <div class="show-image-container">
        <img 
          *ngIf="show.image?.medium; else noImage"
          [src]="show.image?.medium" 
          [alt]="show.name + ' poster'"
          class="show-image"
          loading="lazy"
        />
        <ng-template #noImage>
          <div class="no-image" [attr.aria-label]="'No image available for ' + show.name">
            📺
          </div>
        </ng-template>
      </div>
      
      <div class="show-content">
        <h3 class="show-title">{{ show.name }}</h3>
        
        <div *ngIf="show.rating?.average" class="show-rating" [attr.aria-label]="'Rating: ' + show.rating?.average + ' out of 10'">
          ⭐ {{ show.rating?.average }}/10
        </div>
        
        <div *ngIf="show.genres && show.genres.length > 0" class="show-genres">
          <span *ngFor="let genre of show.genres; let last = last" class="genre">
            {{ genre }}<span *ngIf="!last">, </span>
          </span>
        </div>
        
        <div *ngIf="show.summary" class="show-summary" [innerHTML]="show.summary"></div>
        
        <div *ngIf="show.actors && show.actors.length > 0" class="show-actors">
          <h4>Cast:</h4>
          <ul class="actors-list">
            <li *ngFor="let actor of show.actors" class="actor">{{ actor }}</li>
          </ul>
        </div>
      </div>
    </article>
  `,
  styles: [`
    .show-card {
      display: flex;
      flex-direction: column;
      background: white;
      border-radius: 8px;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15), 0 2px 4px rgba(0, 0, 0, 0.1);
      overflow: hidden;
      transition: all 0.3s ease;
      border: 1px solid #e9ecef;
    }

    .show-card:hover {
      transform: translateY(-6px);
      box-shadow: 0 12px 30px rgba(0, 0, 0, 0.25), 0 6px 12px rgba(0, 0, 0, 0.15);
      border-color: #007bff;
    }

    .show-image-container {
     padding-top: 1rem;
      position: relative;
      width: 100%;
      height: 200px;
      display: flex;
      align-items: center;
      justify-content: center;
   
    }

    .show-image {
      width: 300px;
      height: 200px;
      transition: all 0.3s ease;
      border-radius: 50%;
      border: 3px solid #e9ecef;
    }

    .show-card:hover .show-image {
      transform: scale(1.05);
    }

    .no-image {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 200px;
      height: 200px;
      font-size: 3rem;
      color: #dee2e6;
      background: #f8f9fa;
      flex-direction: column;
      gap: 0.5rem;
      border-radius: 50%;
      border: 3px solid #e9ecef;
    }

    .no-image::after {
      content: 'No Image';
      font-size: 0.9rem;
      color: #adb5bd;
      font-weight: 500;
    }

    .show-content {
      padding: 1.5rem;
      flex: 1;
      display: flex;
      flex-direction: column;
    }

    .show-title {
      margin: 0 0 1rem 0;
      font-size: 1.25rem;
      font-weight: 600;
      color: #333;
      line-height: 1.3;
    }

    .show-rating {
      margin-bottom: 0.75rem;
      font-size: 0.9rem;
      color: #666;
      font-weight: 500;
    }

    .show-genres {
      margin-bottom: 1rem;
      font-size: 0.85rem;
      color: #777;
    }

    .genre {
      font-weight: 500;
    }

    .show-summary {
      margin-bottom: 1rem;
      font-size: 0.9rem;
      line-height: 1.5;
      color: #555;
      flex: 1;
      
      /* Limit summary to 3 lines */
      display: -webkit-box;
      -webkit-line-clamp: 3;
      -webkit-box-orient: vertical;
      overflow: hidden;
    }

    .show-summary :global(p) {
      margin: 0;
    }

    .show-summary :global(b) {
      font-weight: 600;
    }

    .show-actors {
      margin-top: auto;
    }

    .show-actors h4 {
      margin: 0 0 0.5rem 0;
      font-size: 0.9rem;
      font-weight: 600;
      color: #333;
    }

    .actors-list {
      margin: 0;
      padding: 0;
      list-style: none;
      display: flex;
      flex-wrap: wrap;
      gap: 0.5rem;
    }

    .actor {
      background: #f0f0f0;
      padding: 0.25rem 0.5rem;
      border-radius: 4px;
      font-size: 0.8rem;
      color: #555;
    }

    @media (max-width: 768px) {
      .show-image-container {
        height: 250px;
      }
      
      .show-content {
        padding: 1rem;
      }
      
      .show-title {
        font-size: 1.1rem;
      }
    }
  `]
})
export class ShowCardComponent {
  @Input({ required: true }) show!: ShowWithActors;
}

