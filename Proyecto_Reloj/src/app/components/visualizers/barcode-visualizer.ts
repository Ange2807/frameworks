import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TimeService } from '../../services/time.service';

@Component({
  standalone: true,
  selector: 'barcode-visualizer',
  imports: [CommonModule],
  template: `
    <div class="barcode">
      <div class="col"><svg viewBox="0 0 40 100"><rect x="5" [attr.y]="100-(h/24)*100" width="30" [attr.height]="(h/24)*100" class="b"/></svg><div class="lbl">H</div></div>
      <div class="col"><svg viewBox="0 0 40 100"><rect x="5" [attr.y]="100-(m/60)*100" width="30" [attr.height]="(m/60)*100" class="b"/></svg><div class="lbl">M</div></div>
      <div class="col"><svg viewBox="0 0 40 100"><rect x="5" [attr.y]="100-(s/60)*100" width="30" [attr.height]="(s/60)*100" class="b"/></svg><div class="lbl">S</div></div>
    </div>
  `,
  styles: [`:host{display:block}.barcode{display:flex;gap:12px;align-items:flex-end}.barcode svg{width:40px;height:120px}.barcode .b{fill:#111}.barcode .lbl{text-align:center;margin-top:6px}`]
})
export class BarcodeVisualizer{h=0;m=0;s=0;private interval:any;constructor(private time:TimeService){this.update();this.interval=setInterval(()=>this.update(),300)}update(){const d=this.time.now();this.h=d.getHours();this.m=d.getMinutes();this.s=d.getSeconds()}}
