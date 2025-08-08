import { Component, ChangeDetectionStrategy } from '@angular/core';
import { ShowsListComponent } from './shows-list.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ShowsListComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <app-shows-list></app-shows-list>
  `,
  styles: [`
    :host {
      display: block;
      min-height: 100vh;
    }
  `]
})
export class AppComponent {
  title = 'Effective and Performant App Nice to Work With';
}

