import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CatProfile } from './cat-profile';

describe('CatProfile', () => {
  let component: CatProfile;
  let fixture: ComponentFixture<CatProfile>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CatProfile],
    }).compileComponents();

    fixture = TestBed.createComponent(CatProfile);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
