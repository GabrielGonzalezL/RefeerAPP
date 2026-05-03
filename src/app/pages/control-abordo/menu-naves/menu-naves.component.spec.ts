import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { MenuNavesComponent } from './menu-naves.component';

describe('MenuNavesComponent', () => {
  let component: MenuNavesComponent;
  let fixture: ComponentFixture<MenuNavesComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      imports: [MenuNavesComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(MenuNavesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
