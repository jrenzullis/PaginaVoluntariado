export interface DashboardMetrics {
    volunteers: {
        total: number;
        pending: number;
    };
    organizations: {
        total: number;
        pending: number;
    };
    matches: {
        total: number;
        pending: number;
    };
    status: {
        completed: number;
        pending: number;
        accepted: number;
    };
    rates: {
        acceptance: number;
        completion: number;
    };
}
