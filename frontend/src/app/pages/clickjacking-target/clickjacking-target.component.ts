import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-clickjacking-target',
  imports: [CommonModule],
  templateUrl: './clickjacking-target.component.html',
  styleUrl: './clickjacking-target.component.scss'
})
export class ClickjackingTargetComponent {
  dangerousMode = false;
  isEmbedded = window.self !== window.top;

  enableDangerousMode() {
    this.dangerousMode = true;
    window.parent.postMessage({ type: 'clickjacking-danger-activated' }, window.location.origin);
  }

  stopIframeScroll(event: WheelEvent) {
    if (window.self !== window.top) {
      event.preventDefault();
    }
  }
}
