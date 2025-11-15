import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  standalone: true,
  selector: 'app-about',
  imports: [CommonModule],
  template: `
    <div style="max-width:880px;margin:28px auto;padding:20px;background:linear-gradient(180deg,#fff,#fbfbff);border-radius:12px">
      <h2>Acerca</h2>
      <p>Proyecto Recetas — Visualizadores de tiempo. Esta aplicación demuestra varios visualizadores animados para horas, minutos y segundos.</p>
      <p>Versión 1.0 — construido como ejemplo.</p>
    </div>
  `,
})
export class About {}
