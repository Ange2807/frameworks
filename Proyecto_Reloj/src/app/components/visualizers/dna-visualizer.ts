import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TimeService } from '../../services/time.service';

@Component({
  standalone: true,
  selector: 'dna-visualizer',
  imports: [CommonModule],
  template: `<svg viewBox="0 0 200 120"><g *ngFor="let s of helix; let i = index"><line [attr.x1]="s.x1" [attr.y1]="s.y1" [attr.x2]="s.x2" [attr.y2]="s.y2" class="strand" stroke="#9fb6c7" stroke-width="2" /></g></svg>`,
  styles: [":host{display:block}.dna svg{width:260px;height:120px}"]
})
export class DnaVisualizer{helix:any[]=[];private interval:any;constructor(private time:TimeService){this.init();this.interval=setInterval(()=>this.update(),250)}init(){this.helix=Array.from({length:30},(_,i)=>({x1:10+i*6,y1:20+Math.sin(i*0.5)*20,x2:10+i*6,y2:80+Math.cos(i*0.5)*20}))}update(){const d=this.time.now();const t=(d.getMinutes()/60)*Math.PI*2 + (d.getSeconds()/60)*0.1;this.helix.forEach((s,i)=>{s.y1=50+Math.sin(i*0.4+t)*26;s.y2=50+Math.cos(i*0.4+t)*26})}
  ngOnDestroy(){clearInterval(this.interval)}
}
