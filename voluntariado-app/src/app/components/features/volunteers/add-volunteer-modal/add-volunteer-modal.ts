import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Volunteer } from '../../../../interfaces/volunteer';

@Component({
  selector: 'app-add-volunteer-modal',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './add-volunteer-modal.html',
  styleUrl: './add-volunteer-modal.scss',
})
export class AddVolunteerModalComponent {
  @Output() close = new EventEmitter<void>();
  @Output() save = new EventEmitter<Omit<Volunteer, 'id' | 'status'>>();

  volunteerForm: FormGroup;

  constructor(private fb: FormBuilder) {
    this.volunteerForm = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      skills: ['', Validators.required],
      availability: ['', Validators.required],
      interests: ['', Validators.required]
    });
  }

  onSubmit() {
    if (this.volunteerForm.valid) {
      const formValue = this.volunteerForm.value;
      const newVolunteer: Omit<Volunteer, 'id' | 'status'> = {
        name: formValue.name,
        email: formValue.email,
        skills: formValue.skills.split(',').map((s: string) => s.trim()),
        availability: formValue.availability,
        interests: formValue.interests.split(',').map((s: string) => s.trim())
      };
      this.save.emit(newVolunteer);
      this.volunteerForm.reset();
    }
  }

  onClose() {
    this.close.emit();
  }
}
