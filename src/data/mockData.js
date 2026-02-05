
export const KPI_DATA = {
    totalCrossings: 124,
    highRisk: 12,
    activeAlerts: 5,
    slaViolations: 2,
    predictedFailures: 3,
    financialRisk: '₹45,000',
};

export const ACTIONS_DATA = [
    {
        id: 'ACT-001',
        type: 'Dispatch',
        priority: 'Critical',
        title: 'Gate Malfunction at LC-5521',
        impact: 'High accident risk',
        penalty: '₹15,000/hr',
        deadline: '2 hrs remaining',
        assignee: 'Amit S. (Tech)',
        vendor: 'SafetyFirst Infra',
        status: 'Pending',
    },
    {
        id: 'ACT-002',
        type: 'Escalate',
        priority: 'High',
        title: 'SLA Breach: Response Delay',
        impact: 'Contract Violation',
        penalty: '₹30,000',
        deadline: 'Overdue',
        assignee: 'Rajesh Kumar (You)',
        vendor: 'RailTech Solutions',
        status: 'Pending',
    },
];

export const CROSSINGS_DATA = [
    {
        id: 'LC-1042',
        location: 'Mumbai Suburban - Virar East',
        type: 'Manned',
        riskScore: 85,
        riskTrend: 'worsening',
        riskBreakdown: {
            trafficDensity: 'High (1200 PCU/hr)',
            trainFrequency: 'Very High (12/hr)',
            incidentHistory: '2 minor last year',
            equipmentAge: '5 years',
        },
        status: 'Critical',
        systems: {
            gates: 'Malfunction',
            sensors: 'Active',
            cameras: 'Active',
        },
        lastMaintenance: '2024-01-15',
        vendor: 'RailTech Solutions',
        coordinates: '19.46, 72.8',
    },
    {
        id: 'LC-2201',
        location: 'Pune - Lonavala Section',
        type: 'Automated',
        riskScore: 12,
        riskTrend: 'stable',
        riskBreakdown: {
            trafficDensity: 'Low',
            trainFrequency: 'Medium',
            incidentHistory: 'None',
            equipmentAge: '1 year',
        },
        status: 'Operational',
        systems: {
            gates: 'Active',
            sensors: 'Active',
            cameras: 'Active',
        },
        lastMaintenance: '2024-02-01',
        vendor: 'SafetyFirst Infra',
        coordinates: '18.75, 73.4',
    },
    {
        id: 'LC-3390',
        location: 'Nagpur - Wardha Line',
        type: 'Manned',
        riskScore: 65,
        riskTrend: 'improving',
        riskBreakdown: {
            trafficDensity: 'Medium',
            trainFrequency: 'High',
            incidentHistory: '1 near-miss',
            equipmentAge: '3 years',
        },
        status: 'Warning',
        systems: {
            gates: 'Active',
            sensors: 'Intermittent',
            cameras: 'Offline',
        },
        lastMaintenance: '2023-12-20',
        vendor: 'RailTech Solutions',
        coordinates: '21.0, 78.9',
    },
    {
        id: 'LC-1105',
        location: 'Thane - Diva',
        type: 'Automated',
        riskScore: 45,
        riskTrend: 'stable',
        riskBreakdown: {
            trafficDensity: 'High',
            trainFrequency: 'High',
            incidentHistory: 'None',
            equipmentAge: '2 years',
        },
        status: 'Operational',
        systems: {
            gates: 'Active',
            sensors: 'Active',
            cameras: 'Active',
        },
        lastMaintenance: '2024-01-28',
        vendor: 'UrbanGuard Systems',
        coordinates: '19.18, 73.0',
    },
    {
        id: 'LC-5521',
        location: 'Nashik Road',
        type: 'Manned',
        riskScore: 92,
        riskTrend: 'worsening',
        riskBreakdown: {
            trafficDensity: 'Very High',
            trainFrequency: 'Medium',
            incidentHistory: 'High',
            equipmentAge: '8 years',
        },
        status: 'Critical',
        systems: {
            gates: 'Stuck Open',
            sensors: 'Offline',
            cameras: 'Active',
        },
        lastMaintenance: '2023-11-10',
        vendor: 'SafetyFirst Infra',
        coordinates: '19.95, 73.8',
    }
];

export const ALERTS_DATA = [
    {
        id: 1,
        crossingId: 'LC-5521',
        timestamp: '10 mins ago',
        type: 'Gate Malfunction',
        severity: 'Critical',
        status: 'Open',
        lifecycle: 'detected',
        assignee: 'Unassigned',
        eta: 'N/A',
        slaDeadline: '1h 50m remaining',
        description: 'Gate stuck in open position while signal red.',
    },
    {
        id: 2,
        crossingId: 'LC-1042',
        timestamp: '25 mins ago',
        type: 'Obstacle Detected',
        severity: 'High',
        status: 'Investigating',
        lifecycle: 'assigned',
        assignee: 'Team Alpha',
        eta: '15 mins',
        slaDeadline: 'On Track',
        description: 'Vehicle stalled on tracks.',
    },
    {
        id: 3,
        crossingId: 'LC-3390',
        timestamp: '2 hours ago',
        type: 'Camera Offline',
        severity: 'Medium',
        status: 'Resolved',
        lifecycle: 'verified',
        assignee: 'Auto-Recovered',
        eta: 'Done',
        slaDeadline: 'Met',
        description: 'CCTV feed interrupted.',
    },
];

export const FUNDING_STATS = {
    sources: [
        { name: 'Railways Budget', amount: '₹2.5 Cr', percentage: 60 },
        { name: 'Insurance Pool', amount: '₹1.0 Cr', percentage: 25 },
        { name: 'CSR Partners', amount: '₹0.6 Cr', percentage: 15 },
    ],
    monthlyCost: '₹12.4 Lakhs',
    slaCompliance: '94%',
    penalties: '₹45,000',
    paymentStatus: 'Active',
};

export const PARTNER_STATS = {
    accidentReduction: '85%',
    uptime: '99.2%',
    livesProtectedEst: '120+',
};

export const VENDOR_DATA = [
    {
        name: 'SafetyFirst Infra',
        slaScore: '88%',
        avgResponse: '45 mins',
        penalties: '₹15,000',
        rank: 2,
        contractRisk: 'Medium',
    },
    {
        name: 'RailTech Solutions',
        slaScore: '96%',
        avgResponse: '22 mins',
        penalties: '₹0',
        rank: 1,
        contractRisk: 'Low',
    },
    {
        name: 'UrbanGuard Systems',
        slaScore: '75%',
        avgResponse: '1hr 10mins',
        penalties: '₹30,000',
        rank: 3,
        contractRisk: 'High',
    },
];

export const INCIDENTS_DATA = [
    {
        id: 'INC-2023-001',
        date: '2023-12-15',
        title: 'Near-Miss at LC-3390',
        severity: 'Critical',
        rootCause: 'Signal sensor latency > 500ms due to firmware bug.',
        correctiveAction: 'Firmware patched from v2.1 to v2.4 across all units.',
        preventiveMeasure: 'Added redundant latency check in health-beat protocol.',
        status: 'Resolved',
    },
    {
        id: 'INC-2024-004',
        date: '2024-01-20',
        title: 'Gate Hardware Malfunction LC-5521',
        severity: 'High',
        rootCause: 'Hydraulic leak due to seal degradation.',
        correctiveAction: 'Seal replacement and pressure test conducted.',
        preventiveMeasure: 'Preventive maintenance schedule increased to monthly for hydraulic units.',
        status: 'Monitoring',
    },
];
