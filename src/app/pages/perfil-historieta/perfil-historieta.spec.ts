import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PerfilHistorietaComponent } from './perfil-historieta.component';

describe('PerfilHistorietaComponent', () => {
  let component: PerfilHistorietaComponent;
  let fixture: ComponentFixture<PerfilHistorietaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [PerfilHistorietaComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PerfilHistorietaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
