import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TimeService } from '../../services/time.service';

@Component({
  standalone: true,
  selector: 'equation-visualizer',
  imports: [CommonModule],
  template: `
    <div class="equation-viz">
      <div class="formula">θ = 2π × (H/24 + M/1440 + S/86400)</div>
      <div class="value">{{ value | number:'1.6-6' }}</div>
    </div>
  `,
  styles: [`:host{display:block}.equation-viz{display:flex;flex-direction:column;align-items:center;gap:8px}.formula{font-family:monospace}.value{font-weight:700}`]
})
export class EquationVisualizer{h=0;m=0;s=0;value=0;private interval:any;constructor(private time:TimeService){this.update();this.interval=setInterval(()=>this.update(),300)}update(){const d=this.time.now();this.h=d.getHours();this.m=d.getMinutes();this.s=d.getSeconds();this.value=2*Math.PI*(this.h/24 + this.m/1440 + this.s/86400)} }
