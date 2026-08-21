import { Component, Input, HostListener } from '@angular/core';
import { MediaItem } from '../../core/media/media-item.model';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-media-hero',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './media-hero.component.html',
  styleUrl: './media-hero.component.css'
})
export class MediaHeroComponent {
  @Input() media!: MediaItem;
  @Input() titleKey = '';
  @Input() subtitleKey = '';
  @Input() primaryLabelKey = '';
  @Input() primaryRoute = '';
  @Input() secondaryLabelKey = '';
  @Input() secondaryRoute = '';

  videoError = false;

  showVideo(): boolean {
    return !this.videoError && this.media.type === 'video';
  }

  showPoster(): boolean {
    return !this.showVideo();
  }

  onVideoError(): void {
    this.videoError = true;
  }

  @HostListener('window:keydown.escape')
  onEscape(): void {
    const v = document.querySelector('.media-hero-video') as HTMLVideoElement | null;
    if (v) { v.pause(); v.currentTime = 0; }
  }
}
