import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { CargarTorpedoComponent } from './cargar-torpedo.component';

describe('CargarTorpedoComponent', () => {
  let component: CargarTorpedoComponent;
  let fixture: ComponentFixture<CargarTorpedoComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      imports: [CargarTorpedoComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(CargarTorpedoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
