import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TimeService } from '../../services/time.service';

@Component({
  standalone: true,
  selector: 'hourglass-visualizer',
  imports: [CommonModule],
  template: `
    <div class="hourglasses">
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
          <rect clip-path="url(#clipHTop)" x="10" [attr.y]="(60 - ((1 - (h/24)) * 50)).toFixed(2)" width="60" [attr.height]="((1 - (h/24)) * 50).toFixed(2)" class="sand sand-top" />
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
  `,
  styles: [`:host{display:block}.hourglasses{display:flex;flex-direction:column;gap:12px;width:460px}.hourglasses .hg{display:flex;align-items:center;gap:12px}.hg .label{width:90px;color:#a8c3cf;font-weight:600}.hg-svg{width:260px;height:130px}.glass{fill:none;stroke:rgba(255,255,255,0.14);stroke-width:2}.sand{fill:#0fd1d6;opacity:0.92}.sand-top{filter:drop-shadow(0 6px 12px rgba(0,0,0,0.45))}.sand-bottom{filter:drop-shadow(0 6px 12px rgba(0,0,0,0.2));opacity:0.95}.hg .value{width:40px;text-align:right;font-weight:700;color:#1ae1d8}`]
})
export class HourglassVisualizer{
  h=0;m=0;s=0;private interval:any;constructor(private time:TimeService){this.update();this.interval=setInterval(()=>this.update(),200)}update(){const d=this.time.now();this.h=d.getHours();this.m=d.getMinutes();this.s=d.getSeconds()}}
