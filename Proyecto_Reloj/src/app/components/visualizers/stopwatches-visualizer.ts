import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TimeService } from '../../services/time.service';

@Component({
  standalone: true,
  selector: 'app-stopwatches-visualizer',
  imports: [CommonModule],
  template: `
    <div class="sw-wrap">
      <div class="sw" *ngFor="let w of watches">
        <svg viewBox="0 0 120 120" class="sw-svg" preserveAspectRatio="xMidYMid meet">
          <g transform="translate(60,60)">
            <!-- outer case -->
            <circle r="52" class="case" />
            <!-- ticks small -->
            <g *ngFor="let t of w.ticks">
              <line [attr.x1]="t.x1" [attr.y1]="t.y1" [attr.x2]="t.x2" [attr.y2]="t.y2" class="tick" />
            </g>
            <!-- background ring -->
            <circle r="44" class="ring-bg" />
            <!-- filled arc -->
            <circle r="44" class="ring-fill" [attr.stroke-dasharray]="w.dash" />
            <!-- top knob -->
            <rect x="-8" y="-66" width="16" height="8" rx="3" class="knob" />
            <!-- number -->
            <text x="0" y="8" class="num">{{ w.display }}</text>
          </g>
        </svg>
        <div class="sw-label">{{ w.title }}</div>
      </div>
    </div>
  `,
  styles: [
    `:host{display:block}
    .sw-wrap{display:flex;gap:12px;justify-content:center;align-items:flex-start}
    .sw{width:120px;text-align:center}
    .sw-svg{width:120px;height:120px;display:block}
    .case{fill:#fff;stroke:#222;stroke-width:3}
    .tick{stroke:#333;stroke-width:1}
    .ring-bg{fill:none;stroke:#e6f2ff;stroke-width:12;opacity:0.9}
    .ring-fill{fill:none;stroke:#5fb6ff;stroke-width:12;stroke-linecap:butt;transform:rotate(-90deg);transform-origin:center}
    .knob{fill:#333}
    .num{font-family:Inter,system-ui,monospace;font-size:20px;fill:#0b2b3b;font-weight:700;text-anchor:middle}
    .sw-label{margin-top:6px;font-size:12px;color:#333;font-weight:700}
    `,
  ],
})
export class StopwatchesVisualizer {
  watches: Array<any> = [];

  constructor(private time: TimeService) {
    const update = () => {
      const d = this.time.now();
      const h = d.getHours();
      const m = d.getMinutes();
      const s = d.getSeconds();

      const hoursFrac = ((h % 12) + m / 60) / 12;
      const minutesFrac = (m + s / 60) / 60;
      const secondsFrac = s / 60;

      this.watches = [
        this.makeWatch('Horas', hoursFrac, Math.floor((h % 12) === 0 ? 12 : (h % 12))),
        this.makeWatch('Minutos', minutesFrac, m),
        this.makeWatch('Segundos', secondsFrac, s),
      ];
    };
    update();
    setInterval(update, 200);
  }

  makeWatch(title: string, frac: number, value: number) {
    const r = 44;
    const circumference = Math.round(2 * Math.PI * r * 100) / 100;
    const filled = Math.round(circumference * Math.max(0, Math.min(1, frac)) * 100) / 100;
    const dash = `${filled} ${Math.max(0, Math.round((circumference - filled) * 100) / 100)}`;

    // small ticks around
    const ticks: any[] = [];
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      const x1 = Math.cos(a) * (r + 6);
      const y1 = Math.sin(a) * (r + 6);
      const x2 = Math.cos(a) * (r + 14);
      const y2 = Math.sin(a) * (r + 14);
      ticks.push({ x1, y1, x2, y2 });
    }

    return {
      title,
      dash,
      ticks,
      display: String(value).padStart(2, '0'),
    };
  }
}
