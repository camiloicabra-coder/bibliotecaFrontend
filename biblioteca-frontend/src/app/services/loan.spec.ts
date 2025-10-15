import { TestBed } from '@angular/core/testing';

import { Loan, LoanService } from './loan';

describe('Loan', () => {
  let service: LoanService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(LoanService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
