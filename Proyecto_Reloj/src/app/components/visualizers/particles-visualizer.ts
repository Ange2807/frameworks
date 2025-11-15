import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TimeService } from '../../services/time.service';

@Component({
  standalone: true,
  selector: 'particles-visualizer',
  imports: [CommonModule],
  template: `
    <svg viewBox="0 0 200 200">
      <g *ngFor="let p of particles">
        <circle [attr.cx]="p.x" [attr.cy]="p.y" [attr.r]="p.r" [attr.fill]="p.color"></circle>
      </g>
    </svg>
  `,
  styles: [`:host{display:block}.particles svg{width:260px;height:200px}`]
})
export class ParticlesVisualizer{particles:any[]=[];private interval:any;hFrac=0;mFrac=0;sFrac=0;constructor(private time:TimeService){this.init();this.interval=setInterval(()=>this.tick(),200)}init(){this.particles=Array.from({length:40},()=>({x:Math.random()*200,y:Math.random()*200,r:2+Math.random()*3,color:this.randomColor()}))}tick(){const d=this.time.now();this.hFrac=(d.getHours()%24)/24;this.mFrac=d.getMinutes()/60;this.sFrac=d.getSeconds()/60;const hx=this.hFrac*200;const my=this.mFrac*200;this.particles.forEach((p,i)=>{p.x += (hx-p.x)*0.02*(1+Math.sin(i));p.y += (my-p.y)*0.02*(1+Math.cos(i));p.r = 1 + 1.5*this.sFrac})}randomColor(){const hues=[200,260,340,150,30];return `hsl(${hues[Math.floor(Math.random()*hues.length)]} 70% 55%)`}}
