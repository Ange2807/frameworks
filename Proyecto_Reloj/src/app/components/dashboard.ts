import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ClockVisualizer } from './clock-visualizer';
import { TimeService } from '../services/time.service';
import { AuthService } from '../services/auth.service';

@Component({
  standalone: true,
  selector: 'app-dashboard',
  imports: [CommonModule, FormsModule, ClockVisualizer],
  template: `
    <div class="dashboard">
      <header>
        <h2>Visualizadores de Tiempo</h2>
        <div class="user">Usuario: {{ auth.currentUser()?.username || '—' }}
          <button (click)="logout()" *ngIf="auth.isAuthenticated()">Cerrar sesión</button>
        </div>
      </header>

      <section class="controls">
        <label>Visualizador:
          <select [(ngModel)]="selected">
            <option *ngFor="let v of visualizers" [value]="v.id">{{ v.name }}</option>
          </select>
        </label>

        <label>Formato hora:
          <select [(ngModel)]="use24h" (change)="onFormatChange()">
            <option [ngValue]="true">24 h</option>
            <option [ngValue]="false">12 h</option>
          </select>
        </label>

        <label>Offset (segundos): {{ offset }}
          <div class="range-and-time">
            <div class="range-row">
              <input class="range-input" type="range" min="-86400" max="86400" step="1" [(ngModel)]="offset" (input)="applyOffset()" />
            </div>

            <!-- Mover aquí los controles de fijar hora para quedar al lado de la barra -->
            <div class="time-actions inline">
              <div class="time-compact inline-compact">
                <div *ngIf="use24h" class="time-row">
                  <input type="number" class="time-num" min="0" max="23" [(ngModel)]="hourInput" placeholder="HH" (input)="clamp('hour',$event)" />
                  <span class="sep"> : </span>
                  <input type="number" class="time-num" min="0" max="59" [(ngModel)]="minuteInput" placeholder="MM" (input)="clamp('minute',$event)" />
                  <span class="sep"> : </span>
                  <input type="number" class="time-num" min="0" max="59" [(ngModel)]="secondInput" placeholder="SS" (input)="clamp('second',$event)" />
                </div>
                <div *ngIf="!use24h" class="time-row">
                  <input type="time" step="1" class="time-input" [(ngModel)]="targetTime" />
                </div>
              </div>

              <div class="action-row inline-actions">
                <button class="btn btn-apply" (click)="applyTime()" aria-label="Aplicar hora">
                  <svg class="icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                    <circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="1.5" opacity="0.9"/>
                    <path d="M12 7v6l4 2" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
                  </svg>
                  Aplicar hora
                </button>

                <button class="btn btn-toggle" (click)="toggle()" aria-pressed="{{!paused}}" aria-label="Pausa / Reanudar">
                  <svg *ngIf="!paused" class="icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                    <rect x="6" y="5" width="4" height="14" rx="1" fill="currentColor"/>
                    <rect x="14" y="5" width="4" height="14" rx="1" fill="currentColor"/>
                  </svg>
                  <svg *ngIf="paused" class="icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                    <path d="M8 5v14l11-7L8 5z" fill="currentColor"/>
                  </svg>
                  <span class="btn-text">{{ paused ? 'Play' : 'Pausa' }}</span>
                </button>
              </div>
            </div>
          </div>

          <!-- botones -Tope/+Tope eliminados a petición del usuario -->
        </label>
      </section>

      <section class="viewer">
        <clock-visualizer [type]="selected" [use24h]="use24h"></clock-visualizer>
      </section>
    </div>
  `,
  styles: [
    `
    .dashboard{max-width:1200px;margin:0 auto;padding:12px}
    header{display:flex;justify-content:space-between;align-items:center}
    header h2{margin:0;color:var(--text)}
    header .user{display:flex;align-items:center;gap:12px;color:var(--muted)}
    header .user button{padding:8px 10px;border-radius:8px;border:0;background:transparent;color:var(--accent)}
    .controls{display:flex;flex-wrap:wrap;gap:12px;align-items:flex-start;margin:12px 0}
    .controls label{display:flex;flex-direction:column;color:var(--muted);font-weight:600;min-width:220px}
    select{min-width:180px}
    .range-row{display:block;width:100%;margin-top:8px}
    .range-and-time{display:flex;align-items:center;gap:12px}
    .range-row{flex:1;display:block;margin-top:8px}
    .range-row .range-input{display:block;width:100%;box-sizing:border-box;margin:0;padding:0;-webkit-appearance:none;appearance:none;background:transparent}
    .range-row .range-input::-webkit-slider-runnable-track{height:10px;border-radius:8px;background:linear-gradient(90deg,var(--accent),var(--accent-2))}
    .range-row .range-input::-webkit-slider-thumb{-webkit-appearance:none;width:18px;height:18px;border-radius:50%;background:var(--accent-2);margin-top:-4px;box-shadow:0 4px 12px rgba(18,198,207,0.2)}
    .range-row .range-input::-moz-range-track{height:10px;border-radius:8px;background:linear-gradient(90deg,var(--accent),var(--accent-2))}
    .range-row .range-input::-moz-range-thumb{width:18px;height:18px;border-radius:50%;background:var(--accent-2);box-shadow:0 4px 12px rgba(18,198,207,0.2)}
    /* range-actions removed: -Tope/+Tope buttons were deleted */

    /* Compact time input styles */
    .time-actions{display:flex;align-items:center;gap:12px;flex-wrap:nowrap}
    .time-actions.inline{min-width:360px;justify-content:flex-end}
    .time-compact{display:flex;flex-direction:column;gap:6px;flex:0}
    .time-compact.inline-compact{flex-direction:row;align-items:center;gap:8px}
    .time-row{display:flex;gap:8px;align-items:center}
    .time-input{height:36px;padding:6px 10px;border-radius:8px;background:rgba(255,255,255,0.02);border:1px solid rgba(255,255,255,0.04);color:var(--text)}
    /* hide native picker icon where possible */
    .time-input::-webkit-calendar-picker-indicator{display:none}
    .time-input{ -webkit-appearance:none; appearance:none }
    .time-num{width:54px;padding:8px;border-radius:8px;border:1px solid rgba(255,255,255,0.04);background:rgba(255,255,255,0.02);color:var(--text);text-align:center}
    .ampm{padding:8px;border-radius:8px;background:rgba(255,255,255,0.02);border:1px solid rgba(255,255,255,0.04);color:var(--text)}
    .sep{color:var(--muted);font-weight:700}
    .error{color:#ff8b8b;margin-top:6px;font-size:0.9rem}
    /* Botones con iconos */
    .btn{display:inline-flex;align-items:center;gap:8px;padding:8px 12px;border-radius:8px;border:0;cursor:pointer;font-weight:700;color:var(--text);background:rgba(255,255,255,0.02)}
    .btn:hover{filter:brightness(1.05);transform:translateY(-1px)}
    .btn:active{transform:translateY(0)}
    .btn .icon{width:18px;height:18px;display:inline-block;flex:0 0 18px;color:var(--accent-2);opacity:0.98}
    .btn .btn-text{display:inline-block}
    .btn-apply{background:linear-gradient(90deg,var(--accent),var(--accent-2));color:#012;box-shadow:0 6px 18px rgba(18,198,207,0.12)}
    .btn-toggle{background:rgba(255,255,255,0.02);border:1px solid rgba(255,255,255,0.04);color:var(--text)}
    .btn-apply .icon{color:#012}
    .btn svg{vertical-align:middle}
    .action-row{display:flex;gap:10px;align-items:center;margin-top:0}
    .action-row.inline-actions{margin-left:6px}
    /* Reduce button size to match the compact time inputs */
    .btn{padding:6px 10px;font-size:0.95rem}
    .viewer{display:flex;justify-content:center;padding:18px}
  `,
  ],
})
export class Dashboard implements OnInit {
  visualizers = [
    { id: 'digital', name: 'Digital clásico' },
    { id: 'analog', name: 'Analógico' },
    { id: 'gauges', name: 'Velocímetros' },
    { id: 'binary', name: 'Binario' },
    { id: 'bars', name: 'Barras' },
    { id: 'pie', name: 'Pie' },
    { id: 'ondas', name: 'Ondas' },
    { id: 'hourglass', name: 'Relojes de Arena' },
    { id: 'flip', name: 'Cronómetros' },
    { id: 'segments', name: 'Reloj de Segmentos' },
  ];

  selected = 'bars';
  offset = 0;
  paused = false;
  use24h = true;
  targetTime = '';
  readonly MAX_OFFSET = 86400;
  hourInput: number | null = null;
  minuteInput: number | null = null;
  secondInput: number | null = null;
  ampmInput: string = 'AM';
  errorMsg: string | null = null;

  constructor(public time: TimeService, public auth: AuthService, private router: Router) {
    if (!this.auth.isAuthenticated()) {
      this.router.navigate(['/login']);
    }
    this.offset = this.time.offsetSeconds();
    this.paused = this.time.paused();
  }

  ngOnInit(): void {
    // Force default visualizer to 'bars' on load so user sees the wide bars immediately
    this.selected = 'bars';
  }

  applyOffset() {
    this.time.setOffsetSeconds(Number(this.offset));
  }

  setMax() {
    this.offset = this.MAX_OFFSET;
    this.applyOffset();
  }

  setMin() {
    this.offset = -this.MAX_OFFSET;
    this.applyOffset();
  }

  applyTime() {
    const now = new Date();
    let target = new Date(now.getTime());
    if (this.use24h) {
      // 24h numeric inputs: hourInput 0..23
      const hh = Number(this.hourInput ?? NaN);
      const mm = Number(this.minuteInput ?? 0);
      const ss = Number(this.secondInput ?? 0);
      if (isNaN(hh) || hh < 0 || hh > 23) return;
      target.setHours(hh, mm || 0, ss || 0, 0);
    } else {
      // 12h mode uses native time input; parse targetTime (HH:MM or HH:MM:SS)
      if (!this.targetTime) return;
      const parts = this.targetTime.split(':').map((p) => Number(p));
      const hh = parts[0] || 0;
      const mm = parts[1] || 0;
      const ss = parts[2] || 0;
      target.setHours(hh, mm, ss, 0);
    }
    if (target.getTime() <= now.getTime()) target.setDate(target.getDate() + 1);
    const diff = Math.round((target.getTime() - now.getTime()) / 1000);
    this.offset = diff;
    this.applyOffset();
  }

  clamp(field: 'hour' | 'minute' | 'second', evt?: Event) {
    this.errorMsg = null;
    // If we have the raw event, enforce max 2 characters at the input level
    if (evt && evt.target && (evt.target as HTMLInputElement).value !== undefined) {
      const inputEl = evt.target as HTMLInputElement;
      let v = inputEl.value;
      // remove non-digits
      v = v.replace(/[^0-9]/g, '');
      if (v.length > 2) v = v.slice(0, 2);
      // write back trimmed value (keeps UI in sync)
      if (inputEl.value !== v) inputEl.value = v;
      // update bound model accordingly
      const n = v === '' ? null : Number(v);
      if (field === 'hour') this.hourInput = n;
      else if (field === 'minute') this.minuteInput = n;
      else this.secondInput = n;
    }

    if (field === 'hour') {
      const val = Number(this.hourInput);
      if (isNaN(val)) { this.hourInput = null; return; }
      if (this.use24h) {
        if (val < 0) this.hourInput = 0;
        else if (val > 23) this.hourInput = 23;
      } else {
        if (val < 1) this.hourInput = 1;
        else if (val > 12) this.hourInput = 12;
      }
    } else {
      const val = Number(field === 'minute' ? this.minuteInput : this.secondInput);
      if (isNaN(val)) { if (field === 'minute') this.minuteInput = null; else this.secondInput = null; return; }
      if (val < 0) {
        if (field === 'minute') this.minuteInput = 0; else this.secondInput = 0;
      } else if (val > 59) {
        if (field === 'minute') this.minuteInput = 59; else this.secondInput = 59;
      }
    }
  }

  onFormatChange() {
    const now = this.time.now();
    const hh = now.getHours();
    const mm = now.getMinutes();
    const ss = now.getSeconds();
    if (this.use24h) {
      // set numeric 0..23
      this.hourInput = hh;
      this.minuteInput = mm;
      this.secondInput = ss;
    } else {
      // set native time input string for 12h mode (browser will show AM/PM)
      const pad = (n: number) => String(n).padStart(2, '0');
      this.targetTime = `${pad(hh)}:${pad(mm)}:${pad(ss)}`;
    }
  }

  toggle() {
    this.time.togglePaused();
    this.paused = this.time.paused();
  }

  logout() {
    this.auth.logout();
  }
}
