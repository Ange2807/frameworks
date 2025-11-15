import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TimeService } from '../../services/time.service';

@Component({
  standalone: true,
  selector: 'spectrum-visualizer',
  imports: [CommonModule],
  template: `<div class="spectrum" [style.background]="spectrumBg()"><div class="center-text">{{ hh }}:{{ mm }}:{{ ss }}</div></div>`,
  styles: [`:host{display:block}.spectrum{width:100%;height:160px;border-radius:8px;display:flex;align-items:center;justify-content:center;color:#111}`]
})
export class SpectrumVisualizer{
  h=0;m=0;s=0;hh='00';mm='00';ss='00';private interval:any;
  constructor(private time: TimeService){this.update();this.interval=setInterval(()=>this.update(),300)}
  update(){const d=this.time.now();this.h=d.getHours();this.m=d.getMinutes();this.s=d.getSeconds();this.hh=String(this.h).padStart(2,'0');this.mm=String(this.m).padStart(2,'0');this.ss=String(this.s).padStart(2,'0')}
  spectrumBg(){const hue=Math.round((this.h/24)*360);const sat=Math.round((this.m/60)*100);const light=30+Math.round((this.s/60)*40);return `hsl(${hue} ${sat}% ${light}%)`}
}
