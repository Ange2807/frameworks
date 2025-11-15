import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  standalone: true,
  selector: 'app-privacy',
  imports: [CommonModule],
  template: `
    <div style="max-width:880px;margin:28px auto;padding:20px;background:linear-gradient(180deg,#fff,#fbfbff);border-radius:12px">
      <h2>Política de Privacidad</h2>
      <p>Esta aplicación es un ejemplo local; no recopilamos datos personales.</p>
      <p>Si integras servicios externos recuerda añadir la política correspondiente.</p>
    </div>
  `,
})
export class Privacy {}
