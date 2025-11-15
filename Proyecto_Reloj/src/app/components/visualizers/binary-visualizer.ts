import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TimeService } from '../../services/time.service';

@Component({
  standalone: true,
  selector: 'binary-visualizer',
  imports: [CommonModule],
  template: `
    <div class="binary-viz">
      <div class="row">H: <span *ngFor="let b of bits(h)" class="bit" [class.on]="b">{{ b?1:0 }}</span></div>
      <div class="row">M: <span *ngFor="let b of bits(m)" class="bit" [class.on]="b">{{ b?1:0 }}</span></div>
      <div class="row">S: <span *ngFor="let b of bits(s)" class="bit" [class.on]="b">{{ b?1:0 }}</span></div>
    </div>
  `,
  styles: [`:host{display:block}.binary-viz .bit{display:inline-block;width:20px;text-align:center;padding:6px;margin:2px;background:#e9eefb;border-radius:6px}.binary-viz .bit.on{background:#2ecc71;color:#fff}`]
})
export class BinaryVisualizer {
  h=0;m=0;s=0;private interval:any;
  constructor(private time: TimeService){this.update();this.interval=setInterval(()=>this.update(),300)}
  update(){const d=this.time.now();this.h=d.getHours();this.m=d.getMinutes();this.s=d.getSeconds()}
  bits(v:number){const bits=Array.from({length:6},(_,i)=>!!((v>>(5-i))&1));return bits}
}
