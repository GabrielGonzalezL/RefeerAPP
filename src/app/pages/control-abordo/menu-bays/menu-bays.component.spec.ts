import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { MenuBaysComponent } from './menu-bays.component';

describe('MenuBaysComponent', () => {
  let component: MenuBaysComponent;
  let fixture: ComponentFixture<MenuBaysComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      imports: [MenuBaysComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(MenuBaysComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
