import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Organization } from '../../../../interfaces/organization';

@Component({
    selector: 'app-add-organization-modal',
    imports: [CommonModule, ReactiveFormsModule],
    templateUrl: './add-organization-modal.html',
    styleUrl: './add-organization-modal.scss',
})
export class AddOrganizationModalComponent {
    @Output() close = new EventEmitter<void>();
    @Output() save = new EventEmitter<Omit<Organization, 'id' | 'status'>>();

    orgForm: FormGroup;

    constructor(private fb: FormBuilder) {
        this.orgForm = this.fb.group({
            name: ['', Validators.required],
            type: ['', Validators.required],
            location: ['', Validators.required],
            description: ['', Validators.required],
            needs: ['', Validators.required]
        });
    }

    onSubmit() {
        if (this.orgForm.valid) {
            const formValue = this.orgForm.value;
            const newOrg: Omit<Organization, 'id' | 'status'> = {
                name: formValue.name,
                type: formValue.type,
                location: formValue.location,
                description: formValue.description,
                needs: formValue.needs.split(',').map((s: string) => s.trim())
            };
            this.save.emit(newOrg);
            this.orgForm.reset();
        }
    }

    onClose() {
        this.close.emit();
    }
}
