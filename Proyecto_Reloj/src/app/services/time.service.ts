import { Injectable, signal, Signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class TimeService {
  private _now = signal<Date>(new Date());
  private _offsetSeconds = signal<number>(0);
  private _paused = signal<boolean>(false);
  private timer: any;

  readonly now: Signal<Date> = this._now;
  readonly offsetSeconds: Signal<number> = this._offsetSeconds;
  readonly paused: Signal<boolean> = this._paused;

  constructor() {
    this.startTicker();
  }

  private startTicker() {
    this.timer = setInterval(() => this.tick(), 1000);
  }

  private tick() {
    if (this._paused()) return;
    const base = Date.now();
    const adjusted = base + this._offsetSeconds() * 1000;
    this._now.set(new Date(adjusted));
  }

  setOffsetSeconds(sec: number) {
    this._offsetSeconds.set(sec);
    const adjusted = Date.now() + sec * 1000;
    this._now.set(new Date(adjusted));
  }

  setPaused(p: boolean) {
    this._paused.set(p);
  }

  togglePaused() {
    this._paused.set(!this._paused());
  }

  setNow(date: Date) {
    const diff = Math.round((date.getTime() - Date.now()) / 1000);
    this.setOffsetSeconds(diff);
  }
}
