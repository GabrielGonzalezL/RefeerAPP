import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { MenuContenedoresComponent } from './menu-contenedores.component';

describe('MenuContenedoresComponent', () => {
  let component: MenuContenedoresComponent;
  let fixture: ComponentFixture<MenuContenedoresComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      imports: [MenuContenedoresComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(MenuContenedoresComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
