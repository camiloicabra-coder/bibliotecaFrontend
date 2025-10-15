import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LibraryBranches } from './library-branches';

describe('LibraryBranches', () => {
  let component: LibraryBranches;
  let fixture: ComponentFixture<LibraryBranches>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LibraryBranches]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LibraryBranches);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
