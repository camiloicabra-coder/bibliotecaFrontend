import { TestBed } from '@angular/core/testing';

import { LibraryBranch, LibraryBranchService } from './library-branch';

describe('LibraryBranch', () => {
  let service: LibraryBranchService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(LibraryBranchService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
