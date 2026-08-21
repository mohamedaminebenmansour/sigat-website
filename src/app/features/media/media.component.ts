import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MediaService } from '../../core/media/media.service';
import { MediaGalleryComponent } from '../../shared/media/media-gallery.component';

@Component({
  selector: 'app-media',
  standalone: true,
  imports: [CommonModule, MediaGalleryComponent],
  templateUrl: './media.component.html',
  styleUrl: './media.component.css'
})
export class MediaComponent {
  items = this.mediaService.getAll();

  constructor(private readonly mediaService: MediaService) {}
}
