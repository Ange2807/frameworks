import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TimeService } from '../../services/time.service';

@Component({
  standalone: true,
  selector: 'bars-visualizer',
  imports: [CommonModule],
  template: `
    <div class="bars-viz card">
      <div class="bar">
        <div class="label">Horas</div>
        <div class="track-wrap">
          <div class="track">
            <div class="fill" [style.width.%]="hoursPct">
              <span class="in-num">{{ hDisplay }}</span>
            </div>
          </div>
          <div class="max">/ {{ hoursMax }}</div>
        </div>
      </div>

      <div class="bar">
        <div class="label">Minutos</div>
        <div class="track-wrap">
          <div class="track">
            <div class="fill" [style.width.%]="minutesPct">
              <span class="in-num">{{ mDisplay }}</span>
            </div>
          </div>
          <div class="max">/ {{ minutesMax }}</div>
        </div>
      </div>

      <div class="bar">
        <div class="label">Segundos</div>
        <div class="track-wrap">
          <div class="track">
            <div class="fill" [style.width.%]="secondsPct">
              <span class="in-num">{{ sDisplay }}</span>
            </div>
          </div>
          <div class="max">/ {{ secondsMax }}</div>
        </div>
      </div>
    </div>
  `,
  styles: [
    `:host{display:block}
    .card{background:linear-gradient(180deg,#0f1724,#0b1220);color:#cbd5e1;padding:22px;border-radius:12px;box-shadow:0 12px 40px rgba(2,6,23,0.6);width:100%;max-width:1000px;margin:12px auto;box-sizing:border-box}
    .bars-viz{width:100%;display:block;padding:0 8px;box-sizing:border-box}
    .bar{display:flex;align-items:center;gap:24px;margin:16px 0}
    .label{width:90px;font-weight:600;color:#9fb0c6}
    .track-wrap{flex:1;display:flex;align-items:center;gap:12px}
    .track{flex:1;background:#0b2130;border-radius:999px;height:56px;overflow:hidden;position:relative;border:1px solid rgba(255,255,255,0.03)}
    .fill{height:100%;background:linear-gradient(90deg,#08b6e2,#00d4ff);min-width:6px;display:flex;align-items:center;justify-content:flex-end;padding-right:22px;box-shadow:inset -6px 0 18px rgba(0,0,0,0.22);transition:width 300ms ease}
    .in-num{font-weight:800;color:#042133;background:rgba(255,255,255,0.0);padding:2px 6px;border-radius:6px}
    .max{width:48px;text-align:right;color:#9fb0c6;font-weight:600}
    `
  ]
})
export class BarsVisualizer {
  @Input() use24h = true;

  h = 0; m = 0; s = 0;
  hoursMax = 23;
  minutesMax = 59;
  secondsMax = 59;
  hoursPct = 0;
  minutesPct = 0;
  secondsPct = 0;
  hDisplay = '00';
  mDisplay = '00';
  sDisplay = '00';

  private interval: any;
  constructor(private time: TimeService) {
    this.update();
    this.interval = setInterval(() => this.update(), 200);
  }

  ngOnChanges() {
    this.update();
  }

  update() {
    const d = this.time.now();
    const hh = d.getHours();
    const mm = d.getMinutes();
    const ss = d.getSeconds();

    // determine hours scale depending on format
    let hoursValue: number;
    if (this.use24h) {
      // 24-hour mode: 0..23, label /23
      this.hoursMax = 23;
      hoursValue = hh; // 0..23
    } else {
      // 12-hour mode: 1..12, label /12
      this.hoursMax = 12;
      hoursValue = hh % 12 === 0 ? 12 : hh % 12; // 1..12
    }

    this.h = hh;
    this.m = mm;
    this.s = ss;

    this.hDisplay = String(hoursValue).padStart(2, '0');
    this.mDisplay = String(mm).padStart(2, '0');
    this.sDisplay = String(ss).padStart(2, '0');

    this.hoursPct = Math.round((hoursValue / this.hoursMax) * 10000) / 100;
    this.minutesPct = Math.round((mm / this.minutesMax) * 10000) / 100;
    this.secondsPct = Math.round((ss / this.secondsMax) * 10000) / 100;
  }

  ngOnDestroy() {
    clearInterval(this.interval);
  }
}
