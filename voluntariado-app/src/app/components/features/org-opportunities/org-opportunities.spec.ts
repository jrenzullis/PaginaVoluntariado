import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OrgOpportunities } from './org-opportunities';

describe('OrgOpportunities', () => {
  let component: OrgOpportunities;
  let fixture: ComponentFixture<OrgOpportunities>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OrgOpportunities]
    })
    .compileComponents();

    fixture = TestBed.createComponent(OrgOpportunities);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
