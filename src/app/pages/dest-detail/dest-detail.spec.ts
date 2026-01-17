import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DestDetail } from './dest-detail';

describe('DestDetail', () => {
  let component: DestDetail;
  let fixture: ComponentFixture<DestDetail>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DestDetail]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DestDetail);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
