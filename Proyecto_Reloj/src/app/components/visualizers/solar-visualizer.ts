import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TimeService } from '../../services/time.service';

@Component({
  standalone: true,
  selector: 'solar-visualizer',
  imports: [CommonModule],
  template: `
    <div class="solar-viz">
      <svg viewBox="0 0 200 200">
        <g transform="translate(100,100)">
          <circle r="12" class="sun" />
          <g [attr.transform]="'rotate(' + (hFrac*360) + ')'">
            <circle cx="50" cy="0" r="6" class="earth" />
            <g [attr.transform]="'translate(50,0) rotate(' + (mFrac*360) + ')'">
              <circle cx="12" cy="0" r="3" class="moon" />
              <g [attr.transform]="'translate(12,0) rotate(' + (sFrac*360) + ')'">
                <circle cx="6" cy="0" r="1.5" class="sat" />
              </g>
            </g>
          </g>
        </g>
      </svg>
    </div>
  `,
  styles: [`:host{display:block}.solar-viz svg{width:240px;height:240px}.sun{fill:#ffdd57}.earth{fill:#4cc0ff}.moon{fill:#ddd}.sat{fill:#ff8c66}`]
})
export class SolarVisualizer {
  h=0;m=0;s=0;hFrac=0;mFrac=0;sFrac=0;private interval:any;
  constructor(private time: TimeService){this.update();this.interval=setInterval(()=>this.update(),300)}
  update(){const d=this.time.now();this.h=d.getHours();this.m=d.getMinutes();this.s=d.getSeconds();this.hFrac=(this.h%24)/24;this.mFrac=this.m/60;this.sFrac=this.s/60}
}
