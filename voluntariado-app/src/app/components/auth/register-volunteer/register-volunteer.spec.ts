import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RegisterVolunteer } from './register-volunteer';

describe('RegisterVolunteer', () => {
  let component: RegisterVolunteer;
  let fixture: ComponentFixture<RegisterVolunteer>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RegisterVolunteer]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RegisterVolunteer);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
