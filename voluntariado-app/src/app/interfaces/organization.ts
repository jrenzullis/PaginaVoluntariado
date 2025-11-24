export interface Organization {
    id: number;
    name: string;
    type: string;
    location: string;
    description: string;
    needs: string[];
    status: 'pending' | 'approved' | 'rejected';
}
