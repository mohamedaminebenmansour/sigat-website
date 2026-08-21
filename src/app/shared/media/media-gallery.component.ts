import { Component, Input, signal, effect, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MediaItem } from '../../core/media/media-item.model';
import { MediaLightboxComponent } from './media-lightbox.component';

@Component({
  selector: 'app-media-gallery',
  standalone: true,
  imports: [CommonModule, MediaLightboxComponent],
  templateUrl: './media-gallery.component.html',
  styleUrl: './media-gallery.component.css'
})
export class MediaGalleryComponent {
  @Input() items: MediaItem[] = [];
  @Input() showFilter = true;
  @Input() showHeader = true;
  @Input() filterTitleKey = 'media_gallery_title';
  @Input() filterSubtitleKey = 'media_gallery_subtitle';

  activeCategory = signal<MediaItem['category'] | 'all'>('all');
  lightboxIndex = signal<number | null>(null);

  filteredItems(): MediaItem[] {
    const cat = this.activeCategory();
    if (cat === 'all') return this.items;
    return this.items.filter(
      (m) => m.category === cat || (m.tags ?? []).includes(cat)
    );
  }

  openLightbox(index: number): void {
    this.lightboxIndex.set(index);
  }

  closeLightbox(): void {
    this.lightboxIndex.set(null);
  }

  lightboxItems(): MediaItem[] {
    return this.filteredItems();
  }

  categories: { key: MediaItem['category'] | 'all'; labelKey: string }[] = [
    { key: 'all', labelKey: 'media_filter_all' },
    { key: 'projects', labelKey: 'media_filter_projects' },
    { key: 'construction', labelKey: 'media_filter_construction' },
    { key: 'hydraulic', labelKey: 'media_filter_hydraulic' },
    { key: 'equipment', labelKey: 'media_filter_equipment' },
    { key: 'videos', labelKey: 'media_filter_videos' }
  ];

  @HostListener('keydown', ['$event'])
  onGlobalKeydown(event: KeyboardEvent): void {
    if (this.lightboxIndex() === null) return;
    if (event.key === 'Escape') {
      this.closeLightbox();
    }
  }
}
