import { Component, Input, Output, EventEmitter } from '@angular/core';
import { MediaItem } from '../../core/media/media-item.model';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-media-lightbox',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './media-lightbox.component.html',
  styleUrl: './media-lightbox.component.css'
})
export class MediaLightboxComponent {
  @Input() items: MediaItem[] = [];
  @Input() index = 0;
  @Output() close = new EventEmitter<void>();
  @Output() next = new EventEmitter<void>();
  @Output() previous = new EventEmitter<void>();

  get current(): MediaItem {
    return this.items[this.index] ?? this.items[0];
  }

  hasPrevious(): boolean {
    return this.index > 0;
  }

  hasNext(): boolean {
    return this.index < this.items.length - 1;
  }

  onOverlayClick(event: MouseEvent): void {
    if (event.target === event.currentTarget) {
      this.close.emit();
    }
  }

  onKeydown(event: KeyboardEvent): void {
    if (event.key === 'Escape') {
      this.close.emit();
    } else if (event.key === 'ArrowRight' && this.hasNext()) {
      this.next.emit();
    } else if (event.key === 'ArrowLeft' && this.hasPrevious()) {
      this.previous.emit();
    }
  }
}
