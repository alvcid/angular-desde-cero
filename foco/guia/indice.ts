import { Component, HostListener, signal } from '@angular/core';

@Component({
  selector: 'app-indice',
  template: `
    <nav aria-label="Capítulos">
      <div class="rotulo">Contenido <span>{{ actual() + 1 }} / {{ secciones.length }}</span></div>
      <ol>
        @for (s of secciones; track s.id; let i = $index) {
          <li><a [href]="'#' + s.id" [attr.aria-current]="i === actual() ? 'location' : null">
            <span>{{ (i + 1).toString().padStart(2, '0') }}</span>{{ s.dataset['titulo'] }}
          </a></li>
        }
      </ol>
    </nav>
    <label class="compacto">Capítulo
      <select [value]="secciones[actual()].id" (change)="ir($event)">
        @for (s of secciones; track s.id; let i = $index) {
          <option [value]="s.id">{{ i + 1 }} · {{ s.dataset['titulo'] }}</option>
        }
      </select>
    </label>
  `,
})
export class Indice {
  readonly secciones = Array.from(document.querySelectorAll<HTMLElement>('article[data-titulo]'));
  readonly actual = signal(0);

  constructor() {
    this.sincronizar();
  }

  ir(evento: Event): void {
    location.hash = (evento.target as HTMLSelectElement).value;
  }

  @HostListener('window:scroll')
  @HostListener('window:resize')
  @HostListener('window:load')
  sincronizar(): void {
    const altura = document.documentElement.scrollHeight - window.innerHeight;
    const enVista = this.secciones.filter(s => s.getBoundingClientRect().top <= 182);
    this.actual.set(scrollY >= altura - 1 ? this.secciones.length - 1 : Math.max(0, enVista.length - 1));
    document.documentElement.style.setProperty('--avance', (altura > 0 ? 100 * scrollY / altura : 0) + '%');
  }
}
