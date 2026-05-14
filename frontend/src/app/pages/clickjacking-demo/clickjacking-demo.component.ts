import { CommonModule } from '@angular/common';
import { Component, HostListener } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CodeblockComponent } from '../../shared/codeblock/codeblock.component';

@Component({
  selector: 'app-clickjacking-demo',
  imports: [CommonModule, RouterLink, CodeblockComponent],
  templateUrl: './clickjacking-demo.component.html',
  styleUrl: './clickjacking-demo.component.scss'
})
export class ClickjackingDemoComponent {
  dangerActivated = false;
  vulnerableIframeCode = `<iframe
  src="/clickjacking-target"
  class="clickjacking-frame"
></iframe>`;

  frameProtectionCode = `X-Frame-Options: DENY
Content-Security-Policy: frame-ancestors 'none';`;

  sameOriginProtectionCode = `X-Frame-Options: SAMEORIGIN
Content-Security-Policy: frame-ancestors 'self';`;

  @HostListener('window:message', ['$event'])
  onMessage(event: MessageEvent) {
    if (event.origin === window.location.origin && event.data?.type === 'clickjacking-danger-activated') {
      this.dangerActivated = true;
    }
  }
}
