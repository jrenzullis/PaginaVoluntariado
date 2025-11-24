import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
    selector: 'app-add-opportunity-modal',
    standalone: true,
    imports: [CommonModule, ReactiveFormsModule],
    templateUrl: './add-opportunity-modal.html',
    styleUrl: './add-opportunity-modal.scss',
})
export class AddOpportunityModalComponent {
    @Output() close = new EventEmitter<void>();
    @Output() save = new EventEmitter<string>();

    opportunityForm: FormGroup;

    constructor(private fb: FormBuilder) {
        this.opportunityForm = this.fb.group({
            description: ['', Validators.required]
        });
    }

    onSubmit() {
        if (this.opportunityForm.valid) {
            this.save.emit(this.opportunityForm.value.description);
            this.opportunityForm.reset();
        }
    }

    onClose() {
        this.close.emit();
    }
}
