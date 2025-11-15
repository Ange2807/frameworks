import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TimeService } from '../../services/time.service';

@Component({
  standalone: true,
  selector: 'app-gauges-visualizer',
  imports: [CommonModule],
  template: `
    <div class="gauges-wrap">
      <div class="gauge" *ngFor="let g of gauges">
        <svg [attr.viewBox]="g.viewBox" class="gauge-svg" preserveAspectRatio="xMidYMid meet">
          <g transform="translate(150,120)">
            <rect x="-140" y="-110" width="280" height="220" rx="10" class="face" />
            <circle r="96" class="rim" />
            <g *ngFor="let t of g.ticks">
              <line [attr.x1]="t.x1" [attr.y1]="t.y1" [attr.x2]="t.x2" [attr.y2]="t.y2" [class.major]="t.major" class="tick" />
            </g>
            <g *ngFor="let l of g.labels">
              <text [attr.x]="l.x" [attr.y]="l.y" class="lbl">{{ l.v }}</text>
            </g>

            <!-- odometer style small display -->
            <g transform="translate(-40,38)">
              <rect x="-40" y="-14" width="80" height="28" rx="4" class="odometer-bg" />
              <text x="0" y="6" class="odometer-txt">{{ g.display }}</text>
            </g>

            <circle r="14" class="pivot" />
            <g class="needle-wrap" [style.transform]="'rotate(' + g.angle + 'deg)'">
              <!-- triangular needle: wide at base (near pivot) and thin at tip -->
              <path d="M 0 -12 L 88 0 L 0 12 Z" class="needle" />
            </g>
          </g>
        </svg>
        <div class="g-label">{{ g.title }}</div>
      </div>
    </div>
  `,
  styles: [
    `:host{display:block}
    .gauges-wrap{display:flex;gap:18px;justify-content:center;align-items:flex-end;padding:8px}
    .gauge{width:300px;background:linear-gradient(180deg,#000,#070707);border-radius:8px;padding:10px;color:#fff;box-shadow:0 8px 40px rgba(0,0,0,0.8)}
    .gauge-svg{width:100%;height:220px;display:block}
    .face{fill:#000}
    .rim{fill:none;stroke:#111;stroke-width:18}
    .tick{stroke:#fff;stroke-width:2;opacity:0.95}
    .tick.major{stroke-width:3}
    .lbl{fill:#fff;font-size:13px;text-anchor:middle;font-weight:600}
    .pivot{fill:#222;stroke:#444;stroke-width:2}
    .needle{fill:#d33;filter:drop-shadow(0 8px 16px rgba(0,0,0,0.7))}
    .needle-wrap{transform-origin:0px 0px;transition:transform 420ms cubic-bezier(.2,.9,.25,1)}
    .g-label{margin-top:6px;text-align:center;font-weight:700;color:#ddd}
    .odometer-bg{fill:#111;stroke:#333}
    .odometer-txt{fill:#fff;font-family:monospace;font-size:12px;text-anchor:middle}
    `,
  ],
})
export class GaugesVisualizer {
  @Input() use24h = true;

  gauges: Array<any> = [];

  constructor(private time: TimeService) {
    const update = () => {
      const d = this.time.now();
      const h = d.getHours();
      const m = d.getMinutes();
      const s = d.getSeconds();

      // choose hours scale depending on use24h
      const hoursMax = this.use24h ? 24 : 12;
      const hoursValue = this.use24h ? h + m / 60 : (h % 12 === 0 ? 12 : h % 12) + m / 60;

      this.gauges = [
        this.makeGauge('Horas', hoursValue, hoursMax),
        this.makeGauge('Minutos', m + s / 60, 60),
        this.makeGauge('Segundos', s, 60),
      ];
    };
    update();
    setInterval(update, 200);
  }

  makeGauge(title: string, value: number, max: number) {
    const start = -120; // deg
    const end = 120;
    const frac = Math.max(0, Math.min(1, value / max));
    // needle angle (positive rotates clockwise)
    const angle = start + frac * (end - start);

    // compute ticks and labels around semicircle
    const ticks: any[] = [];
    const labels: any[] = [];
    const radiusOuter = 96;
    const radiusInner = 78;
    const steps = max >= 60 ? 12 : Math.min(max, 12);

    for (let i = 0; i <= steps; i++) {
      const a = (start + (i / steps) * (end - start)) * (Math.PI / 180);
      const x1 = Math.cos(a) * radiusInner;
      const y1 = Math.sin(a) * radiusInner;
      const x2 = Math.cos(a) * radiusOuter;
      const y2 = Math.sin(a) * radiusOuter;
      const major = i % Math.ceil(steps / 6) === 0;
      ticks.push({ x1, y1, x2, y2, major });

      const lx = Math.cos(a) * (radiusOuter - 28);
      const ly = Math.sin(a) * (radiusOuter - 28) + 6;
      const labelVal = Math.round((i / steps) * max);
      labels.push({ x: lx, y: ly, v: labelVal });
    }

    return {
      title,
      viewBox: '0 0 300 240',
      ticks,
      labels,
      angle,
      display: Math.floor(value).toString().padStart(2, '0'),
    };
  }
}
