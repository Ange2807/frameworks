import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TimeService } from '../services/time.service';
import { ConcentricVisualizer } from './visualizers/concentric-visualizer';
import { BinaryVisualizer } from './visualizers/binary-visualizer';
import { SolarVisualizer } from './visualizers/solar-visualizer';
import { SpectrumVisualizer } from './visualizers/spectrum-visualizer';
import { BarcodeVisualizer } from './visualizers/barcode-visualizer';
import { HourglassVisualizer } from './visualizers/hourglass-visualizer';
import { WaterVisualizer } from './visualizers/water-visualizer';
import { RadarVisualizer } from './visualizers/radar-visualizer';
import { EquationVisualizer } from './visualizers/equation-visualizer';
import { ParticlesVisualizer } from './visualizers/particles-visualizer';
import { DnaVisualizer } from './visualizers/dna-visualizer';
import { GaugesVisualizer } from './visualizers/gauges-visualizer';
import { StopwatchesVisualizer } from './visualizers/stopwatches-visualizer';
import { BarsVisualizer } from './visualizers/bars-visualizer';
import { AnalogVisualizer } from './visualizers/analog-visualizer';
import { ConcentricVisualizer as _unused } from './visualizers/concentric-visualizer';
// segments visualizer was moved to its own file; no named imports needed here

@Component({
  selector: 'clock-visualizer',
  standalone: true,
  imports: [CommonModule, GaugesVisualizer, StopwatchesVisualizer, BarsVisualizer, AnalogVisualizer],
  template: `
    <div class="viz-wrap">
      <div class="viz-header">{{ title }}</div>
      <div class="viz-body" [ngSwitch]="type">

        <!-- Digital clásico -->
        <div *ngSwitchCase="'digital'" class="digital">{{ hh }}<span class="sep">:</span>{{ mm }}<span class="sep">:</span>{{ ss }} <span *ngIf="!use24h" class="ampm">{{ ampm }}</span></div>

        <!-- Analógico (componente dedicado) -->
        <div *ngSwitchCase="'analog'" class="analog">
          <app-analog-visualizer></app-analog-visualizer>
        </div>

        <!-- Binario (mantener) -->
        <div *ngSwitchCase="'binary'" class="binary">
          <div class="row">H: <span *ngFor="let b of bin(h)" class="bit" [class.on]="b">{{ b?1:0 }}</span></div>
          <div class="row">M: <span *ngFor="let b of bin(m)" class="bit" [class.on]="b">{{ b?1:0 }}</span></div>
          <div class="row">S: <span *ngFor="let b of bin(s)" class="bit" [class.on]="b">{{ b?1:0 }}</span></div>
        </div>

        <!-- Barras con números (componente separado) -->
        <div *ngSwitchCase="'bars'" class="bars">
          <bars-visualizer [use24h]="use24h"></bars-visualizer>
        </div>

        <!-- Pie de horas/minutos/segundos (mantener pero mostrar 3 arcs) -->
        <div *ngSwitchCase="'pie'" class="pie">
          <svg viewBox="0 0 36 36" class="circular">
            <!-- hours (radius 8) -->
            <circle class="c-bg" cx="18" cy="18" r="8"></circle>
            <circle class="c-fill hours" cx="18" cy="18" r="8" [attr.stroke-dasharray]="dash(h,24,8)"></circle>
            <!-- minutes (radius 11) -->
            <circle class="c-bg" cx="18" cy="18" r="11"></circle>
            <circle class="c-fill minutes" cx="18" cy="18" r="11" [attr.stroke-dasharray]="dash(m,60,11)"></circle>
            <!-- seconds (radius 14) -->
            <circle class="c-bg" cx="18" cy="18" r="14"></circle>
            <circle class="c-fill seconds" cx="18" cy="18" r="14" [attr.stroke-dasharray]="dash(s,60,14)"></circle>
          </svg>
          <div class="center">{{ hh }}:{{ mm }}:{{ ss }}</div>
        </div>

        <!-- Ondas: Reloj de Ondas (Horas/Minutos/Segundos) -->
        <div *ngSwitchCase="'ondas'" class="waves-wrap">
          <div class="waves-panel">
            <div class="row">
              <div class="label">Horas</div>
              <svg class="wave-svg" viewBox="0 0 800 80" preserveAspectRatio="none">
                <path [attr.d]="hoursPath" class="wave hours" />
              </svg>
              <div class="value">{{ h }}</div>
            </div>
            <div class="row">
              <div class="label">Minutos</div>
              <svg class="wave-svg" viewBox="0 0 800 80" preserveAspectRatio="none">
                <path [attr.d]="minutesPath" class="wave minutes" />
              </svg>
              <div class="value">{{ m }}</div>
            </div>
            <div class="row">
              <div class="label">Segundos</div>
              <svg class="wave-svg" viewBox="0 0 800 80" preserveAspectRatio="none">
                <path [attr.d]="secondsPath" class="wave seconds" />
              </svg>
              <div class="value">{{ s }}</div>
            </div>
          </div>
        </div>

        <!-- Relojes de arena -->
        <div *ngSwitchCase="'hourglass'" class="hourglasses">
          <div class="hg">
            <div class="label">Horas</div>
            <svg viewBox="0 0 80 120" class="hg-svg" preserveAspectRatio="xMidYMid meet">
              <defs>
                <clipPath id="clipHTop">
                  <polygon points="10,10 70,10 40,60" />
                </clipPath>
                <clipPath id="clipHBottom">
                  <polygon points="10,110 70,110 40,60" />
                </clipPath>
              </defs>
              <polygon class="glass" points="10,10 70,10 40,60" />
              <polygon class="glass" points="10,110 70,110 40,60" />
              <!-- top sand -->
              <rect clip-path="url(#clipHTop)" x="10" [attr.y]="(60 - ((1 - (h/24)) * 50)).toFixed(2)" width="60" [attr.height]="((1 - (h/24)) * 50).toFixed(2)" class="sand sand-top" />
              <!-- bottom sand -->
              <rect clip-path="url(#clipHBottom)" x="10" [attr.y]="(110 - ((h/24) * 50)).toFixed(2)" width="60" [attr.height]="((h/24) * 50).toFixed(2)" class="sand sand-bottom" />
            </svg>
            <div class="value">{{ h }}</div>
          </div>

          <div class="hg">
            <div class="label">Minutos</div>
            <svg viewBox="0 0 80 120" class="hg-svg" preserveAspectRatio="xMidYMid meet">
              <defs>
                <clipPath id="clipMTop">
                  <polygon points="10,10 70,10 40,60" />
                </clipPath>
                <clipPath id="clipMBottom">
                  <polygon points="10,110 70,110 40,60" />
                </clipPath>
              </defs>
              <polygon class="glass" points="10,10 70,10 40,60" />
              <polygon class="glass" points="10,110 70,110 40,60" />
              <rect clip-path="url(#clipMTop)" x="10" [attr.y]="(60 - ((1 - (m/60)) * 50)).toFixed(2)" width="60" [attr.height]="((1 - (m/60)) * 50).toFixed(2)" class="sand sand-top" />
              <rect clip-path="url(#clipMBottom)" x="10" [attr.y]="(110 - ((m/60) * 50)).toFixed(2)" width="60" [attr.height]="((m/60) * 50).toFixed(2)" class="sand sand-bottom" />
            </svg>
            <div class="value">{{ m }}</div>
          </div>

          <div class="hg">
            <div class="label">Segundos</div>
            <svg viewBox="0 0 80 120" class="hg-svg" preserveAspectRatio="xMidYMid meet">
              <defs>
                <clipPath id="clipSTop">
                  <polygon points="10,10 70,10 40,60" />
                </clipPath>
                <clipPath id="clipSBottom">
                  <polygon points="10,110 70,110 40,60" />
                </clipPath>
              </defs>
              <polygon class="glass" points="10,10 70,10 40,60" />
              <polygon class="glass" points="10,110 70,110 40,60" />
              <rect clip-path="url(#clipSTop)" x="10" [attr.y]="(60 - ((1 - (s/60)) * 50)).toFixed(2)" width="60" [attr.height]="((1 - (s/60)) * 50).toFixed(2)" class="sand sand-top" />
              <rect clip-path="url(#clipSBottom)" x="10" [attr.y]="(110 - ((s/60) * 50)).toFixed(2)" width="60" [attr.height]="((s/60) * 50).toFixed(2)" class="sand sand-bottom" />
            </svg>
            <div class="value">{{ s }}</div>
          </div>
        </div>

        <!-- Velocímetros (3 gauges) -->
        <div *ngSwitchCase="'gauges'" class="gauges-case">
          <app-gauges-visualizer [use24h]="use24h"></app-gauges-visualizer>
        </div>

        <!-- Cronómetros: reemplaza Flip cards -->
        <div *ngSwitchCase="'flip'" class="stopwatches-case">
          <app-stopwatches-visualizer></app-stopwatches-visualizer>
        </div>

        <!-- Reloj de 7 segmentos (id: segments) -->
        <div *ngSwitchCase="'segments'" class="segments-wrap">
          <div class="seg-row">
            <div class="seg-label">Horas</div>
            <div class="digits">
              <svg class="digit" viewBox="0 0 50 100" *ngFor="let ds of hoursSegs; let i = index">
                <g class="segments">
                  <polygon [class.on]="ds[0]" points="10,5 40,5 34,12 16,12" class="seg a" />
                  <polygon [class.on]="ds[1]" points="40,5 44,10 44,44 40,50 34,44 34,12" class="seg b" />
                  <polygon [class.on]="ds[2]" points="40,50 44,56 44,90 40,95 34,88 34,56" class="seg c" />
                  <polygon [class.on]="ds[3]" points="10,95 40,95 34,88 16,88" class="seg d" />
                  <polygon [class.on]="ds[4]" points="6,50 10,56 16,56 16,88 10,95 6,90" class="seg e" />
                  <polygon [class.on]="ds[5]" points="6,5 10,12 16,12 16,44 10,50 6,44" class="seg f" />
                  <polygon [class.on]="ds[6]" points="10,50 16,44 34,44 40,50 34,56 16,56" class="seg g" />
                </g>
              </svg>
            </div>
            <div class="seg-value">{{ h }}</div>
          </div>

          <div class="seg-row">
            <div class="seg-label">Minutos</div>
            <div class="digits">
              <svg class="digit" viewBox="0 0 50 100" *ngFor="let ds of minutesSegs">
                <g class="segments">
                  <polygon [class.on]="ds[0]" points="10,5 40,5 34,12 16,12" class="seg a" />
                  <polygon [class.on]="ds[1]" points="40,5 44,10 44,44 40,50 34,44 34,12" class="seg b" />
                  <polygon [class.on]="ds[2]" points="40,50 44,56 44,90 40,95 34,88 34,56" class="seg c" />
                  <polygon [class.on]="ds[3]" points="10,95 40,95 34,88 16,88" class="seg d" />
                  <polygon [class.on]="ds[4]" points="6,50 10,56 16,56 16,88 10,95 6,90" class="seg e" />
                  <polygon [class.on]="ds[5]" points="6,5 10,12 16,12 16,44 10,50 6,44" class="seg f" />
                  <polygon [class.on]="ds[6]" points="10,50 16,44 34,44 40,50 34,56 16,56" class="seg g" />
                </g>
              </svg>
            </div>
            <div class="seg-value">{{ m }}</div>
          </div>

          <div class="seg-row">
            <div class="seg-label">Segundos</div>
            <div class="digits">
              <svg class="digit" viewBox="0 0 50 100" *ngFor="let ds of secondsSegs">
                <g class="segments">
                  <polygon [class.on]="ds[0]" points="10,5 40,5 34,12 16,12" class="seg a" />
                  <polygon [class.on]="ds[1]" points="40,5 44,10 44,44 40,50 34,44 34,12" class="seg b" />
                  <polygon [class.on]="ds[2]" points="40,50 44,56 44,90 40,95 34,88 34,56" class="seg c" />
                  <polygon [class.on]="ds[3]" points="10,95 40,95 34,88 16,88" class="seg d" />
                  <polygon [class.on]="ds[4]" points="6,50 10,56 16,56 16,88 10,95 6,90" class="seg e" />
                  <polygon [class.on]="ds[5]" points="6,5 10,12 16,12 16,44 10,50 6,44" class="seg f" />
                  <polygon [class.on]="ds[6]" points="10,50 16,44 34,44 40,50 34,56 16,56" class="seg g" />
                </g>
              </svg>
            </div>
            <div class="seg-value">{{ s }}</div>
          </div>
        </div>

        <!-- Default fallback -->
        <div *ngSwitchDefault class="digital">{{ hh }}:{{ mm }}:{{ ss }}</div>
      </div>
    </div>
  `,
  styles: [
    `
    :host{display:block}
    :host{display:block;width:100%}
    .viz-wrap{width:100%;background:var(--card-grad);border-radius:12px;padding:20px;box-shadow:0 12px 40px rgba(0,0,0,0.6);box-sizing:border-box;color:var(--text)}
    .viz-header{font-weight:700;color:var(--muted);margin-bottom:8px;text-align:center}
    .viz-body{display:flex;align-items:center;justify-content:center;min-height:220px}
    .digital{font-family:Inter,system-ui,monospace;font-size:3.2rem;letter-spacing:0.02em;color:var(--accent-2);font-weight:700;text-shadow:0 6px 22px rgba(18,198,207,0.12)}
    .digital .sep{opacity:0.95;margin:0 6px;color:rgba(255,255,255,0.85)}
    /* Analog clock styles: larger, dark face with glowing rim and colored hands */
    .analog-svg{width:360px;height:360px}
    .analog{display:flex;align-items:center;justify-content:center;background:var(--panel);padding:36px;border-radius:18px;box-shadow:0 24px 60px rgba(2,10,18,0.75)}
    .rim{fill:none;stroke:#0aa0ab;stroke-width:6;filter:drop-shadow(0 18px 40px rgba(10,160,171,0.45));opacity:0.95}
    .face{fill:#0b1720;stroke:#072431;stroke-width:0.6}
    .tick{stroke:#0fb6c0;stroke-width:3;opacity:0.95;stroke-linecap:round}
    .hand{stroke-linecap:round;transform-origin:50% 50%;}
    .hand.second{stroke:#24d7de;stroke-width:2;opacity:0.95}
    .hand.minute{stroke:#13c6cf;stroke-width:7;opacity:0.98}
    .hand.hour{stroke:#ffffff;stroke-width:10;opacity:0.98}
    /* center hub: glow + core */
    .hub-glow{fill:#13c6cf;opacity:0.18;filter:blur(6px)}
    .hub-core{fill:#13c6cf;filter:drop-shadow(0 8px 20px rgba(19,198,207,0.45))}
    .binary .bit{display:inline-block;width:20px;text-align:center;padding:6px;margin:2px;background:rgba(255,255,255,0.03);border-radius:6px;color:var(--muted)}
    .binary .bit.on{background:var(--accent);color:#022122}
    .bars{width:100%}
    .bar{display:flex;align-items:center;margin:8px 0;gap:8px}
    .bar label{width:20px}
    .bar .fill{flex:1;height:14px;background:linear-gradient(90deg,var(--accent),var(--accent-2));border-radius:8px}
    .bar .num{min-width:56px;text-align:right;font-weight:700;color:#022122}
    .pie{position:relative;width:160px;height:160px}
    .c-bg{fill:none;stroke:#eee;stroke-width:2}
    .c-fill{fill:none;stroke-width:2.6;stroke-linecap:round;transform:rotate(-90deg);transform-origin:center}
    .hours{stroke:#7b61ff}
    .minutes{stroke:#00b894}
    .seconds{stroke:#ff6b6b}
    .center{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-weight:700}
    /* Waves visual */
    .waves-wrap{width:100%;display:flex;justify-content:center}
    .waves-panel{background:var(--panel);padding:22px;border-radius:12px;width:100%;color:var(--muted)}
    .waves-panel .row{display:flex;align-items:center;gap:18px;padding:14px 0;border-bottom:1px solid rgba(255,255,255,0.02)}
    .waves-panel .row:last-child{border-bottom:none}
    .label{width:100px;padding-left:8px;font-weight:600;color:var(--muted)}
    .value{width:40px;text-align:right;color:var(--accent-2);font-weight:700}
    .wave-svg{flex:1;height:64px}
    .wave{fill:none;stroke-width:3;filter:drop-shadow(0 6px 14px rgba(0,0,0,0.6))}
    .wave.hours{stroke:#ffffff;stroke-linecap:round;stroke-linejoin:round;opacity:0.98}
    .wave.minutes{stroke:#0fd1d6;stroke-linecap:round;stroke-linejoin:round}
    .wave.seconds{stroke:#0fd1d6;stroke-linecap:round;stroke-linejoin:round;stroke-dasharray:4 6}
    .dots .dot-row{display:flex;flex-wrap:wrap;gap:4px;justify-content:center}
    .dot{width:10px;height:10px;border-radius:50%;background:#eee}
    .dot.on{background:#556bff}
    /* Hourglass styles */
    .hourglasses{display:flex;flex-direction:column;gap:12px;width:460px}
    .hourglasses .hg{display:flex;align-items:center;gap:12px}
    .hg .label{width:90px;color:#a8c3cf;font-weight:600}
    .hg-svg{width:260px;height:130px}
    .glass{fill:none;stroke:rgba(255,255,255,0.14);stroke-width:2}
    .sand{fill:var(--accent);opacity:0.92}
    .sand-top{filter:drop-shadow(0 6px 12px rgba(0,0,0,0.45))}
    .sand-bottom{filter:drop-shadow(0 6px 12px rgba(0,0,0,0.2));opacity:0.95}
    .hg .value{width:40px;text-align:right;font-weight:700;color:var(--accent-2)}
    .flip{display:flex;gap:8px}
    .flap{background:#111;color:#fff;padding:8px 12px;border-radius:6px;font-weight:700}
    .spiral svg{width:220px;height:220px}
    /* Segments clock */
    .segments-wrap{width:520px;background:linear-gradient(180deg,var(--panel),#0b1b24);border-radius:12px;padding:18px;color:var(--muted)}
    .seg-row{display:flex;align-items:center;gap:16px;padding:8px 0;border-bottom:1px solid rgba(255,255,255,0.02)}
    .seg-row:last-child{border-bottom:none}
    .seg-label{width:90px;font-weight:700;color:var(--muted)}
    .digits{display:flex;gap:8px}
    .digit{width:60px;height:120px}
    .seg{fill:rgba(255,255,255,0.06)}
    .seg.on{fill:#ffffff}
    .segments .seg{transition:fill 160ms}
    .seg-value{width:40px;text-align:right;font-weight:700;color:var(--accent-2)}
  `,
  ],
})
export class ClockVisualizer {
  @Input() type = 'digital';
  @Input() use24h = true;
  @Input() title = '';

  hh = '00';
  mm = '00';
  ss = '00';
  ampm = '';
  h = 0;
  m = 0;
  s = 0;
  dateStr = '';
  ticks: Array<any> = [];
  spiralPoints: Array<{ x: number; y: number }> = [];
  hoursPath = '';
  minutesPath = '';
  secondsPath = '';
  hoursSegs: boolean[][] = [];
  minutesSegs: boolean[][] = [];
  secondsSegs: boolean[][] = [];

  constructor(private time: TimeService) {
    this.generateTicks();
    this.generateSpiral(120);
    const update = () => {
      const d = this.time.now();
      this.h = d.getHours();
      this.m = d.getMinutes();
      this.s = d.getSeconds();
      // compute displayed hour according to 12/24 format
      if (this.use24h) {
        this.hh = String(this.h).padStart(2, '0');
        this.ampm = '';
      } else {
        const h12 = this.h % 12 === 0 ? 12 : this.h % 12;
        this.hh = String(h12).padStart(2, '0');
        this.ampm = this.h < 12 ? 'AM' : 'PM';
      }
      this.mm = String(this.m).padStart(2, '0');
      this.ss = String(this.s).padStart(2, '0');
      this.dateStr = d.toLocaleDateString();
      this.generateWaves();
      this.updateSegmentArrays();
    };
    update();
    setInterval(update, 250);
  }

  updateSegmentArrays() {
    const hd = this.digits(this.h, 2);
    const md = this.digits(this.m, 2);
    const sd = this.digits(this.s, 2);
    this.hoursSegs = hd.map((d) => this.segBools(d));
    this.minutesSegs = md.map((d) => this.segBools(d));
    this.secondsSegs = sd.map((d) => this.segBools(d));
  }

  segBools(digit: number) {
    if (digit < 0 || digit > 9) return Array(7).fill(false);
    const mask = this.SEG_MAP[digit];
    return Array.from({ length: 7 }, (_, i) => ((mask >> (6 - i)) & 1) === 1);
  }

  generateWaves() {
    // create three sine-like paths for hours, minutes and seconds
    const w = 800;
    const hSamples = 120;
    const hFrac = (this.h % 24) / 24;
    const mFrac = this.m / 60;
    const sFrac = this.s / 60;

    const hoursCycles = 1 + hFrac * 2; // 1..3
    const minutesCycles = 2 + mFrac * 3; // 2..5
    const secondsCycles = 3 + sFrac * 5; // 3..8

    this.hoursPath = this.buildSinePath(w, hSamples, hoursCycles, 18, 40, hFrac * Math.PI * 2 * 0.5);
    this.minutesPath = this.buildSinePath(w, hSamples, minutesCycles, 14, 40, mFrac * Math.PI * 2 * 0.7);
    this.secondsPath = this.buildSinePath(w, hSamples, secondsCycles, 14, 40, sFrac * Math.PI * 2);
  }

  buildSinePath(width: number, samples: number, cycles: number, amplitude: number, baseline: number, phase = 0) {
    const dx = width / (samples - 1);
    let d = '';
    for (let i = 0; i < samples; i++) {
      const x = i * dx;
      const t = i / (samples - 1);
      const y = baseline + Math.sin((t * cycles * Math.PI * 2) + phase) * amplitude;
      if (i === 0) d += `M ${x.toFixed(2)} ${y.toFixed(2)}`;
      else d += ` L ${x.toFixed(2)} ${y.toFixed(2)}`;
    }
    return d;
  }

  generateTicks() {
    const arr = [];
    for (let i = 0; i < 12; i++) {
      const angle = (i / 12) * Math.PI * 2;
      // shorter ticks to match reference (small dashes around rim)
      const x1 = 50 + Math.cos(angle) * 38;
      const y1 = 50 + Math.sin(angle) * 38;
      const x2 = 50 + Math.cos(angle) * 46;
      const y2 = 50 + Math.sin(angle) * 46;
      arr.push({ x1, y1, x2, y2 });
    }
    this.ticks = arr;
  }

  generateSpiral(points: number) {
    const arr = [];
    for (let i = 0; i < points; i++) {
      const a = 0.2 * i;
      const r = 0.4 * i;
      const x = Math.cos(a) * r;
      const y = Math.sin(a) * r;
      arr.push({ x: x * 10, y: y * 10 });
    }
    this.spiralPoints = arr;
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

  makeArray(n: number) {
    return Array.from({ length: n }, (_, i) => i);
  }

  // --- 7-seg helpers ---
  private SEG_MAP = [
    0b1111110, // 0
    0b0110000, // 1
    0b1101101, // 2
    0b1111001, // 3
    0b0110011, // 4
    0b1011011, // 5
    0b1011111, // 6
    0b1110000, // 7
    0b1111111, // 8
    0b1111011, // 9
  ];

  digits(value: number, places: number) {
    const arr: number[] = [];
    let v = Math.floor(Math.abs(value));
    for (let i = 0; i < places; i++) {
      arr.unshift(v % 10);
      v = Math.floor(v / 10);
    }
    return arr;
  }

  segOn(digit: number, segIndex: number) {
    if (digit < 0 || digit > 9) return false;
    const mask = this.SEG_MAP[digit];
    // segIndex 0..6 corresponds to segments a..g
    return ((mask >> (6 - segIndex)) & 1) === 1;
  }

  dash(value: number, max: number, radius: number) {
    // value can be raw value (h, m, s) or fraction if max ===1
    let fraction = 0;
    if (max === 1) {
      fraction = Number(value);
    } else {
      fraction = Number(value) / Number(max);
    }
    const circumference = 2 * Math.PI * radius;
    const filled = Math.round(circumference * fraction * 100) / 100;
    const rest = Math.round((circumference - filled) * 100) / 100;
    return `${filled} ${rest}`;
  }
}

