import { AfterViewChecked, Component, OnInit } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { LucideAngularModule, Bug, TriangleAlert } from 'lucide-angular';
import { CodeblockComponent } from '../../shared/codeblock/codeblock.component';

interface Comment {
  id: number;
  username: string;
  content: string;
  createdAt: string;
  safeContent?: SafeHtml;
}

@Component({
  selector: 'app-xss',
  standalone: true,
  imports: [CommonModule, FormsModule, DatePipe, LucideAngularModule, CodeblockComponent],
  templateUrl: './xss.component.html',
  styleUrls: ['./xss.component.scss']
})
export class XssComponent implements OnInit, AfterViewChecked {
  readonly Bug = Bug;
  readonly TriangleAlert = TriangleAlert;

  comments: Comment[] = [];
  newComment = '';
  newUsername = '';
  private lastRenderedCommentIds = new Set<number>();

  vulnerableCode = `// Szandekosan serulekeny frontend demo reszlet
this.http.get<Comment[]>('/api/comments')
  .subscribe(data => {
    this.comments = data.map(comment => ({
      ...comment,
      safeContent: this.sanitizer.bypassSecurityTrustHtml(comment.content)
    }));
  });

// A demo ezutan a megjelenitett script tageket ujra letrehozza,
// hogy a Stored XSS hatasa latvanyosan demonstralhato legyen.`;

  xssRawCode = `<img src=x onerror="alert('Stored XSS demo')">
<script>alert('Stored script executed')</script>
<img src=x onerror="document.body.style.background='#fee2e2'">`;

  secureCode = `// Biztonsagosabb irany production rendszerben
// 1. ne hasznalj bypassSecurityTrustHtml-t felhasznaloi tartalomra
// 2. tarold es jelenitsd meg a kommentet egyszeru szovegkent
// 3. ha HTML engedelyezett, szerver- es kliensoldali sanitization szukseges

<div class="comment-content">
  {{ comment.content }}
</div>

// Backend oldalon csak engedelyezett HTML elemeket szabad atengedni,
// script, event handler es javascript: URL nelkul.`;

  constructor(private http: HttpClient, private sanitizer: DomSanitizer) {}

  ngOnInit() {
    this.loadComments();
  }

  ngAfterViewChecked() {
    this.executePendingScripts();
  }

  loadComments() {
    this.http.get<Comment[]>('/api/comments').subscribe(data => {
      this.comments = data.map(c => ({
        ...c,
        safeContent: this.sanitizer.bypassSecurityTrustHtml(c.content)
      }));
      this.lastRenderedCommentIds.clear();
    });
  }

  submit() {
    if (!this.newComment.trim() || !this.newUsername.trim()) return;

    this.http.post('/api/comments', {
      username: this.newUsername,
      content: this.newComment
    }).subscribe(() => {
      this.newComment = '';
      this.newUsername = '';
      this.loadComments();
    });
  }

  private executePendingScripts() {
    for (const c of this.comments) {
      if (this.lastRenderedCommentIds.has(c.id)) continue;

      const container = document.getElementById(`comment-${c.id}`);
      if (!container) continue;

      const scripts = Array.from(container.querySelectorAll('script'));
      scripts.forEach((oldScript) => {
        const newScript = document.createElement('script');

        for (let i = 0; i < oldScript.attributes.length; i++) {
          const attr = oldScript.attributes[i];
          newScript.setAttribute(attr.name, attr.value);
        }

        newScript.text = oldScript.textContent ?? '';
        container.appendChild(newScript);
      });

      this.lastRenderedCommentIds.add(c.id);
    }
  }
}
