import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MenuReferPage } from './menu-refer.page';

describe('MenuReferPage', () => {
  let component: MenuReferPage;
  let fixture: ComponentFixture<MenuReferPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MenuReferPage] 
    }).compileComponents();

    fixture = TestBed.createComponent(MenuReferPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});