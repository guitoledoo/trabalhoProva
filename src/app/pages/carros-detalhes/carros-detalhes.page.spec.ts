import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CarrosDetalhesPage } from './carros-detalhes.page';

describe('CarrosDetalhesPage', () => {
  let component: CarrosDetalhesPage;
  let fixture: ComponentFixture<CarrosDetalhesPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(CarrosDetalhesPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
