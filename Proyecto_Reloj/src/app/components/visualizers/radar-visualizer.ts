import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TimeService } from '../../services/time.service';

@Component({
  standalone: true,
  selector: 'radar-visualizer',
  imports: [CommonModule],
  template: `
    <div class="radar-viz">
      <svg viewBox="0 0 200 200">
        <g transform="translate(100,100)">
          <circle r="90" class="r-bg" />
          <g [attr.transform]="'rotate(' + (hFrac*360) + ')'"><line x1="0" y1="0" x2="80" y2="0" class="r-long" /></g>
          <g [attr.transform]="'rotate(' + (mFrac*360) + ')'"><line x1="0" y1="0" x2="60" y2="0" class="r-mid" /></g>
          <g [attr.transform]="'rotate(' + (sFrac*360) + ')'"><line x1="0" y1="0" x2="40" y2="0" class="r-short" /></g>
        </g>
      </svg>
    </div>
  `,
  styles: [`:host{display:block}.radar-viz svg{width:240px;height:240px}.r-bg{fill:none;stroke:#e9eefb}.r-long{stroke:#7afcff;stroke-width:2}.r-mid{stroke:#6b5cff;stroke-width:2}.r-short{stroke:#ff6b6b;stroke-width:2}`]
})
export class RadarVisualizer{h=0;m=0;s=0;hFrac=0;mFrac=0;sFrac=0;private interval:any;constructor(private time:TimeService){this.update();this.interval=setInterval(()=>this.update(),200)}update(){const d=this.time.now();this.h=d.getHours();this.m=d.getMinutes();this.s=d.getSeconds();this.hFrac=(this.h%24)/24;this.mFrac=this.m/60;this.sFrac=this.s/60}}
