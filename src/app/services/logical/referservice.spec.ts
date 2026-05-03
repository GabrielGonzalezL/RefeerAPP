import { TestBed } from '@angular/core/testing';

import { Referservice } from './referservice';

describe('Referservice', () => {
  let service: Referservice;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Referservice);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
