import { Component, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TimeService } from '../../services/time.service';

@Component({
  standalone: true,
  selector: 'app-analog-visualizer',
  imports: [CommonModule],
  template: `
    <div class="analog-panel">
      <svg viewBox="0 0 200 200" class="analog-svg" aria-hidden>
        <defs>
          <radialGradient id="rimGrad" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#07323a" />
            <stop offset="60%" stop-color="#05242b" />
            <stop offset="100%" stop-color="#02171b" />
          </radialGradient>
        </defs>
        <!-- rim -->
        <circle cx="100" cy="100" r="96" class="rim" />
        <!-- face -->
        <circle cx="100" cy="100" r="86" class="face" />

        <!-- ticks -->
        <g *ngFor="let t of ticks">
          <line [attr.x1]="t.x1" [attr.y1]="t.y1" [attr.x2]="t.x2" [attr.y2]="t.y2" class="tick" />
        </g>

        <!-- hands -->
        <g [attr.transform]="'rotate(' + seconds + ' 100 100)'">
          <line x1="100" y1="100" x2="100" y2="30" class="hand second" />
        </g>
        <g [attr.transform]="'rotate(' + minutes + ' 100 100)'">
          <line x1="100" y1="100" x2="100" y2="40" class="hand minute" />
        </g>
        <g [attr.transform]="'rotate(' + hours + ' 100 100)'">
          <line x1="100" y1="110" x2="100" y2="60" class="hand hour" />
        </g>

        <!-- hub -->
        <circle cx="100" cy="100" r="8" class="hub-glow" />
        <circle cx="100" cy="100" r="3.5" class="hub-core" />
      </svg>
    </div>
  `,
  styles: [
    `:host{display:block}
    .analog-panel{display:flex;align-items:center;justify-content:center;padding:20px}
    .analog-svg{width:360px;height:360px}
    .rim{fill:url(#rimGrad);stroke:none;filter:drop-shadow(0 18px 40px rgba(3,50,60,0.5))}
    .face{fill:#0b1720;stroke:rgba(255,255,255,0.02);stroke-width:1}
    .tick{stroke:#2fbfc6;stroke-width:3;stroke-linecap:round;opacity:0.95}
    .hand{stroke-linecap:round;}
    .hand.second{stroke:#2fdfe6;stroke-width:2}
    .hand.minute{stroke:#12c6cf;stroke-width:8}
    .hand.hour{stroke:#ffffff;stroke-width:10}
    .hub-glow{fill:#12c6cf;opacity:0.12;filter:blur(6px)}
    .hub-core{fill:#12c6cf;filter:drop-shadow(0 8px 18px rgba(18,198,207,0.45))}
    `,
  ],
})
export class AnalogVisualizer implements OnDestroy {
  ticks: Array<any> = [];
  hours = 0;
  minutes = 0;
  seconds = 0;
  private timer: any;

  constructor(private time: TimeService) {
    this.generateTicks();
    this.update();
    this.timer = setInterval(() => this.update(), 200);
  }

  generateTicks() {
    const arr: any[] = [];
    for (let i = 0; i < 12; i++) {
      const angle = (i / 12) * Math.PI * 2;
      const x1 = 100 + Math.cos(angle) * 72;
      const y1 = 100 + Math.sin(angle) * 72;
      const x2 = 100 + Math.cos(angle) * 82;
      const y2 = 100 + Math.sin(angle) * 82;
      arr.push({ x1, y1, x2, y2 });
    }
    this.ticks = arr;
  }

  update() {
    const d = this.time.now();
    const h = d.getHours();
    const m = d.getMinutes();
    const s = d.getSeconds();
    this.seconds = s * 6; // degrees
    this.minutes = m * 6 + s * 0.1;
    this.hours = (h % 12) * 30 + m * 0.5;
  }

  ngOnDestroy() {
    clearInterval(this.timer);
  }
}
