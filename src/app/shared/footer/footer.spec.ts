import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RouterModule } from '@angular/router'; // Importante si tienes enlaces en el footer
import { FooterComponent } from './footer'; // Asegúrate de que el nombre de la clase sea FooterComponent

describe('FooterComponent', () => {
  let component: FooterComponent;
  let fixture: ComponentFixture<FooterComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      // Agregamos RouterModule por si tienes un routerLink hacia "Inicio" o "Contacto"
      imports: [FooterComponent, RouterModule.forRoot([])],
    }).compileComponents();

    fixture = TestBed.createComponent(FooterComponent);
    component = fixture.componentInstance;
    fixture.detectChanges(); // Esto inicializa el componente
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});