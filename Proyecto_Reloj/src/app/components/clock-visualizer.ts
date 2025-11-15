import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TimeService } from '../services/time.service';

@Component({
  selector: 'clock-visualizer',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="viz" [ngSwitch]="type">
      <div *ngSwitchCase="'digital'" class="digital">{{ hh }}:{{ mm }}:{{ ss }}</div>

      <div *ngSwitchCase="'analog'" class="analog">
        <svg viewBox="0 0 100 100">
          <circle cx="50" cy="50" r="48" class="face" />
          <g [attr.transform]="'rotate(' + secondsAngle + ' 50 50)'">
            <line x1="50" y1="50" x2="50" y2="18" class="hand second" />
          </g>
          <g [attr.transform]="'rotate(' + minutesAngle + ' 50 50)'">
            <line x1="50" y1="50" x2="50" y2="24" class="hand minute" />
          </g>
          <g [attr.transform]="'rotate(' + hoursAngle + ' 50 50)'">
            <line x1="50" y1="50" x2="50" y2="32" class="hand hour" />
          </g>
        </svg>
      </div>

      <div *ngSwitchCase="'binary'" class="binary">
        <div class="row">H: <span *ngFor="let b of bin(h)" class="bit" [class.on]="b">{{ b?1:0 }}</span></div>
        <div class="row">M: <span *ngFor="let b of bin(m)" class="bit" [class.on]="b">{{ b?1:0 }}</span></div>
        <div class="row">S: <span *ngFor="let b of bin(s)" class="bit" [class.on]="b">{{ b?1:0 }}</span></div>
      </div>

      <div *ngSwitchCase="'bars'" class="bars">
        <div class="bar"><label>H</label><div class="fill" [style.width.%]="(h/24)*100"></div></div>
        <div class="bar"><label>M</label><div class="fill" [style.width.%]="(m/60)*100"></div></div>
        <div class="bar"><label>S</label><div class="fill" [style.width.%]="(s/60)*100"></div></div>
      </div>

      <div *ngSwitchCase="'rings'" class="rings">
        <div class="ring" [style.background]="ringGradient(h,m,s)">
          <div class="label">{{ hh }}:{{ mm }}:{{ ss }}</div>
        </div>
      </div>

      <div *ngSwitchCase="'text'" class="text">Hoy es {{ dateStr }} — {{ hh }}:{{ mm }}:{{ ss }}</div>

      <div *ngSwitchCase="'segments'" class="segments">{{ hh }}:{{ mm }}:{{ ss }}</div>

      <div *ngSwitchCase="'color'" class="color" [style.background]="colorBg()">{{ hh }}:{{ mm }}:{{ ss }}</div>

      <div *ngSwitchCase="'pie'" class="pie">
        <svg viewBox="0 0 36 36" class="circular">
          <path class="circle-bg" d="M18 2.0845
            a 15.9155 15.9155 0 0 1 0 31.831
            a 15.9155 15.9155 0 0 1 0-31.831"/>
          <path class="circle" [attr.stroke-dasharray]="pieDash(ss/60)"></path>
        </svg>
        <div class="center">{{ ss }}s</div>
      </div>

      <div *ngSwitchDefault class="digital">{{ hh }}:{{ mm }}:{{ ss }}</div>
    </div>
  `,
  styles: [
    `
    .viz{font-family: system-ui, Arial; display:flex; align-items:center; justify-content:center;}
    .digital{font-size:2rem; font-weight:600}
    .analog svg{width:200px;height:200px}
    .face{fill:#fff;stroke:#222}
    .hand{stroke:#222;stroke-linecap:round;stroke-width:1.8}
    .hand.second{stroke:#d33}
    .hand.minute{stroke:#333;stroke-width:2}
    .hand.hour{stroke:#000;stroke-width:3}
    .binary .bit{display:inline-block;width:16px;text-align:center;padding:4px;margin:2px;background:#eee;border-radius:4px}
    .binary .bit.on{background:#2ecc71;color:#fff}
    .bars{width:220px}
    .bar{display:flex;align-items:center;margin:6px 0}
    .bar label{width:18px}
    .bar .fill{height:14px;background:#88c; border-radius:6px}
    .rings .ring{width:160px;height:160px;border-radius:50%;display:flex;align-items:center;justify-content:center;color:#fff}
    .text{font-size:1rem}
    .segments{font-family:monospace;font-size:1.6rem;background:#000;color:#0f0;padding:8px;border-radius:8px}
    .color{color:#fff;padding:20px;border-radius:12px}
    .pie{width:140px;height:140px;position:relative}
    .circular{width:100%;height:100%}
    .circle-bg{fill:none;stroke:#eee;stroke-width:2.8}
    .circle{fill:none;stroke:#ff7a59;stroke-width:2.8;stroke-linecap:round;stroke-dasharray:0 100}
    .center{position:absolute;left:0;right:0;top:0;bottom:0;display:flex;align-items:center;justify-content:center;font-weight:600}
  `,
  ],
})
export class ClockVisualizer {
  @Input() type = 'digital';

  hh = '00';
  mm = '00';
  ss = '00';
  h = 0;
  m = 0;
  s = 0;
  dateStr = '';

  constructor(private time: TimeService) {
    const update = () => {
      const d = this.time.now();
      this.h = d.getHours();
      this.m = d.getMinutes();
      this.s = d.getSeconds();
      this.hh = String(this.h).padStart(2, '0');
      this.mm = String(this.m).padStart(2, '0');
      this.ss = String(this.s).padStart(2, '0');
      this.dateStr = d.toLocaleDateString();
    };
    update();
    setInterval(update, 250);
  }

  get hoursAngle() {
    return (this.h % 12) * 30 + this.m * 0.5;
  }
  get minutesAngle() {
    return this.m * 6 + this.s * 0.1;
  }
  get secondsAngle() {
    return this.s * 6;
  }

  bin(val: number) {
    const bits = Array.from({ length: 6 }, (_, i) => (val >> (5 - i)) & 1);
    return bits.map((b) => !!b);
  }

  colorBg() {
    const h = Math.round((this.h / 24) * 360);
    const l = 50 + Math.round((this.s / 60) * 10);
    return `hsl(${h} 80% ${l}%)`;
  }

  ringGradient(h: number, m: number, s: number) {
    const pH = Math.round((h / 24) * 360);
    const pM = Math.round((m / 60) * 360);
    const pS = Math.round((s / 60) * 360);
    return `conic-gradient(hsl(${pH} 70% 50%), hsl(${pM} 70% 40%), hsl(${pS} 70% 30%))`;
  }

  pieDash(fraction: number) {
    const pct = Math.round(fraction * 100);
    return `${pct} ${100 - pct}`;
  }
}
