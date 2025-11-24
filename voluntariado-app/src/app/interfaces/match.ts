export interface Match {
    id: number;
    volunteerId: number;
    volunteerName: string;
    volunteerEmail?: string;
    volunteerSkills?: string[];
    volunteerInterests?: string[];
    organizationId: number;
    organizationName: string;
    organizationEmail?: string;
    organizationNeeds?: string[];
    description?: string;
    status: 'pending' | 'approved' | 'rejected' | 'completed';
    date: string;
}
