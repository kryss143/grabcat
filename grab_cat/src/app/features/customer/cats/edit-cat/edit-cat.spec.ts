import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditCat } from './edit-cat';

describe('EditCat', () => {
  let component: EditCat;
  let fixture: ComponentFixture<EditCat>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EditCat],
    }).compileComponents();

    fixture = TestBed.createComponent(EditCat);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
