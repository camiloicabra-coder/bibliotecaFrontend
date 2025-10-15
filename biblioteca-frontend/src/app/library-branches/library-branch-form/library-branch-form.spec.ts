import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LibraryBranchForm } from './library-branch-form';

describe('LibraryBranchForm', () => {
  let component: LibraryBranchForm;
  let fixture: ComponentFixture<LibraryBranchForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LibraryBranchForm]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LibraryBranchForm);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
