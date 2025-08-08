import { Component, ChangeDetectionStrategy, Input } from '@angular/core';

@Component({
  selector: 'app-error-message',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="error-message" role="alert" aria-live="polite">
      <div class="error-icon">⚠️</div>
      <div class="error-content">
        <h3>Something went wrong</h3>
        <p>{{ message || 'An unexpected error occurred. Please try again.' }}</p>
      </div>
    </div>
  `,
  styles: [`
    .error-message {
      display: flex;
      align-items: center;
      gap: 1rem;
      padding: 1rem;
      margin: 1rem 0;
      background-color: #fee;
      border: 1px solid #fcc;
      border-radius: 8px;
      color: #c33;
    }

    .error-icon {
      font-size: 1.5rem;
      flex-shrink: 0;
    }

    .error-content h3 {
      margin: 0 0 0.5rem 0;
      font-size: 1.1rem;
      font-weight: 600;
    }

    .error-content p {
      margin: 0;
      font-size: 0.9rem;
      line-height: 1.4;
    }
  `]
})
export class ErrorMessageComponent {
  @Input() message: string | null = null;
}

