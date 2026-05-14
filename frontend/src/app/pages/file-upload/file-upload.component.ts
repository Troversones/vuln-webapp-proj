import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import { CodeblockComponent } from '../../shared/codeblock/codeblock.component';

@Component({
  selector: 'app-file-upload',
  imports: [CommonModule, CodeblockComponent],
  templateUrl: './file-upload.component.html',
  styleUrl: './file-upload.component.scss'
})
export class FileUploadComponent {
  selectedFile: File | null = null;
  uploadedFileUrl: string | null = null;
  errorMessage: string = '';
  uploadedFiles: any[] = [];

  maliciousHtmlExample = `<!doctype html>
<html lang="hu">
  <head>
    <meta charset="utf-8">
    <title>Uploaded HTML demo</title>
  </head>
  <body>
    <h1>Unsafe File Upload demo</h1>
    <script>
      alert('A feltoltott HTML fajl JavaScript kodot futtatott.');
    </script>
  </body>
</html>`;

  constructor(private http: HttpClient) {
    this.loadUploadedFiles();
  }

  onFileSelected(event: Event) {
    const input = event.target as HTMLInputElement;

    if (!input.files || input.files.length === 0) {
      this.selectedFile = null;
      return;
    }

    this.selectedFile = input.files[0];
    this.errorMessage = '';
  }

  uploadFile() {
    if (!this.selectedFile) {
      this.errorMessage = 'Nincs fájl kiválasztva!';
      return;
    }

    const formData = new FormData();
    formData.append('file', this.selectedFile);

    this.http.post<any>('/api/upload', formData)
      .subscribe({
        next: (res: any) => {
          if (res.error) {
            this.errorMessage = res.error;
            return;
          }

          this.uploadedFileUrl = res.fileUrl;
          this.errorMessage = '';
          this.loadUploadedFiles();
        },
        error: () => {
          this.errorMessage = 'Hiba történt a fájl feltöltése során!';
        }
      });
  }

  loadUploadedFiles() {
    this.http.get<any>('/api/upload/list')
      .subscribe({
        next: (res: any) => {
          this.uploadedFiles = res.files || [];
        },
        error: () => {
          this.uploadedFiles = [];
        }
      });
  }
}
