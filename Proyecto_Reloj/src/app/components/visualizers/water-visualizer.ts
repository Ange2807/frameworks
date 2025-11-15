import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TimeService } from '../../services/time.service';

@Component({
  standalone: true,
  selector: 'water-visualizer',
  imports: [CommonModule],
  template: `
    <div class="water-viz">
      <div class="tank"><div class="fill" [style.height.%]="(h/24)*100"></div><div class="cap">H</div></div>
      <div class="tank"><div class="fill" [style.height.%]="(m/60)*100"></div><div class="cap">M</div></div>
      <div class="tank"><div class="fill" [style.height.%]="(s/60)*100"></div><div class="cap">S</div></div>
    </div>
  `,
  styles: [`:host{display:block}.water-viz{display:flex;gap:12px}.tank{width:80px;height:120px;border-radius:6px;border:2px solid #e6eefb;position:relative;overflow:hidden;background:#f8fbff}.tank .fill{position:absolute;left:0;right:0;bottom:0;background:linear-gradient(180deg,#6fb1ff,#4c8eff)}.tank .cap{position:absolute;left:0;right:0;top:6px;text-align:center;font-weight:700;color:#123}`]
})
export class WaterVisualizer{h=0;m=0;s=0;private interval:any;constructor(private time:TimeService){this.update();this.interval=setInterval(()=>this.update(),200)}update(){const d=this.time.now();this.h=d.getHours();this.m=d.getMinutes();this.s=d.getSeconds()}}
