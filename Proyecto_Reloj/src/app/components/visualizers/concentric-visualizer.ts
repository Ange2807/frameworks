import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TimeService } from '../../services/time.service';

@Component({
  standalone: true,
  selector: 'concentric-visualizer',
  imports: [CommonModule],
  template: `
    <div class="concentric-viz">
      <svg viewBox="0 0 120 120">
        <g transform="translate(60,60)">
          <circle r="50" class="bg" />
          <circle r="50" class="fill hours" [attr.stroke-dasharray]="dash(h,24,50)"></circle>
          <circle r="36" class="bg" />
          <circle r="36" class="fill minutes" [attr.stroke-dasharray]="dash(m,60,36)"></circle>
          <circle r="22" class="bg" />
          <circle r="22" class="fill seconds" [attr.stroke-dasharray]="dash(s,60,22)"></circle>
        </g>
      </svg>
    </div>
  `,
  styles: [`:host{display:block}.concentric-viz svg{width:220px;height:220px}.concentric-viz .bg{fill:none;stroke:#f0f2f8;stroke-width:6}.concentric-viz .fill{fill:none;stroke-width:6;stroke-linecap:round;transform:rotate(-90deg);transform-origin:center}.concentric-viz .hours{stroke:#6b5cff}.concentric-viz .minutes{stroke:#00c29a}.concentric-viz .seconds{stroke:#ff6b6b}`]
})
export class ConcentricVisualizer {
  h = 0; m = 0; s = 0;
  private interval: any;
  constructor(private time: TimeService) {
    this.update();
    this.interval = setInterval(() => this.update(), 300);
  }
  update() {
    const d = this.time.now();
    this.h = d.getHours();
    this.m = d.getMinutes();
    this.s = d.getSeconds();
  }
  dash(value: number, max: number, radius: number) {
    const fraction = Number(value) / Number(max);
    const circumference = 2 * Math.PI * radius;
    const filled = Math.round(circumference * fraction * 100) / 100;
    const rest = Math.round((circumference - filled) * 100) / 100;
    return `${filled} ${rest}`;
  }
}
