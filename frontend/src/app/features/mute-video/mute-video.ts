import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';

@Component({
  selector: 'app-mute-video',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './mute-video.html',
  styleUrl: './mute-video.scss',
})
export class MuteVideo {
  file: File | null = null;
  loading = false;

  constructor(private http: HttpClient) { }

  onFile(e: Event) {
    const input = e.target as HTMLInputElement;
    this.file = input.files?.[0] ?? null;
  }

  upload() {
    if (!this.file) return;

    this.loading = true;

    const formData = new FormData();
    formData.append('video', this.file);

    this.http.post(
      'http://localhost:3000/mute-video',
      formData,
      { responseType: 'blob' }
    ).subscribe((blob: Blob) => {
      const url = URL.createObjectURL(blob);

      const a = document.createElement('a');
      a.href = url;
      a.download = 'mute-video.mp4';
      a.click();

      URL.revokeObjectURL(url);
      this.loading = false;
    });
  }
}
