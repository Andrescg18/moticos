import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RouterModule } from '@angular/router'; // Necesario porque tu componente usa routerLink
import { InicioComponent } from './inicio'; // Asegúrate de que el archivo se llame inicio.ts

describe('InicioComponent', () => {
  let component: InicioComponent;
  let fixture: ComponentFixture<InicioComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      // Si el componente es Standalone, va en imports
      imports: [InicioComponent, RouterModule.forRoot([])], 
    }).compileComponents();

    fixture = TestBed.createComponent(InicioComponent);
    component = fixture.componentInstance;
    fixture.detectChanges(); // Esto dispara la detección de cambios inicial
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});