export interface Volunteer {
    id: number;
    name: string;
    email: string;
    skills: string[];
    availability: string;
    interests: string[];
    status: 'pending' | 'approved' | 'rejected';
}
