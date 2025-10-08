// --- TYPE DEFINITIONS ---

// Defines the structure for each type of electronic device
export interface DeviceData {
    weight: number;
    lifespan: number;
    value: number;
    materials: {
        lead: number;
        mercury: number;
        plastic: number;
        gold: number;
        silver: number;
        copper: number;
        aluminum: number;
    };
}

// Defines the list of all supported device types
export type DeviceType = keyof typeof deviceData;

// Defines the structure for a user's device entry
export interface Device {
    id: number;
    type: DeviceType;
    age: number;
}

// Defines the structure for a recycling center
export interface RecyclingCenter {
    name: string;
    address: string;
    lat: number;
    lng: number;
}

// Defines the structure for a user's account
export interface User {
    name: string;
    email: string;
    password_hint: string; // In a real app, never store plain passwords
    memberSince: string;
}


// --- APPLICATION DATA ---

// Hardcoded database of users for login simulation
export const userData: { [email: string]: User } = {
    "demo@user.com": {
        name: "Alex Doe",
        email: "demo@user.com",
        password_hint: "password123",
        memberSince: "October 2025"
    },
    "test@user.com": {
        name: "Jane Smith",
        email: "test@user.com",
        password_hint: "testing123",
        memberSince: "September 2025"
    }
};

// All data related to e-waste devices
export const deviceData: { [key: string]: DeviceData } = {
    'Smartphone': { weight: 0.18, lifespan: 4, value: 350, materials: { lead: 0.001, mercury: 0.0001, plastic: 0.09, gold: 0.034, silver: 0.35, copper: 16, aluminum: 25 } },
    'Laptop': { weight: 2.2, lifespan: 6, value: 1200, materials: { lead: 0.03, mercury: 0.0005, plastic: 0.7, gold: 0.2, silver: 1, copper: 500, aluminum: 400 } },
    'Tablet': { weight: 0.6, lifespan: 5, value: 500, materials: { lead: 0.005, mercury: 0.0002, plastic: 0.3, gold: 0.05, silver: 0.5, copper: 50, aluminum: 100 } },
    'Desktop PC': { weight: 10, lifespan: 8, value: 1800, materials: { lead: 1.5, mercury: 0.002, plastic: 2.5, gold: 0.5, silver: 5, copper: 1500, aluminum: 2000 } },
    'Monitor': { weight: 5.5, lifespan: 8, value: 700, materials: { lead: 0.5, mercury: 0.001, plastic: 1.5, gold: 0.05, silver: 0.8, copper: 300, aluminum: 600 } },
    'Television (LED)': { weight: 15, lifespan: 10, value: 900, materials: { lead: 0.8, mercury: 0.001, plastic: 4.0, gold: 0.1, silver: 2, copper: 800, aluminum: 1000 } },
    'Printer': { weight: 7, lifespan: 5, value: 400, materials: { lead: 0.1, mercury: 0.000, plastic: 3.0, gold: 0.01, silver: 0.2, copper: 100, aluminum: 500 } },
    'Microwave Oven': { weight: 12, lifespan: 9, value: 300, materials: { lead: 0, mercury: 0, plastic: 2.0, gold: 0, silver: 0, copper: 600, aluminum: 1000 } },
    'Router': { weight: 0.5, lifespan: 6, value: 150, materials: { lead: 0.002, mercury: 0.000, plastic: 0.3, gold: 0.02, silver: 0.1, copper: 40, aluminum: 50 } },
    'Keyboard': { weight: 0.8, lifespan: 7, value: 100, materials: { lead: 0.001, mercury: 0, plastic: 0.6, gold: 0.005, silver: 0.01, copper: 30, aluminum: 20 } },
    'Mouse': { weight: 0.1, lifespan: 5, value: 50, materials: { lead: 0.0005, mercury: 0, plastic: 0.08, gold: 0.001, silver: 0.002, copper: 5, aluminum: 1 } },
    'Speakers': { weight: 0.7, lifespan: 5, value: 200, materials: { lead: 0.002, mercury: 0, plastic: 0.4, gold: 0.01, silver: 0.05, copper: 50, aluminum: 30 } },
    'External Hard Drive': { weight: 0.25, lifespan: 6, value: 250, materials: { lead: 0.001, mercury: 0, plastic: 0.1, gold: 0.01, silver: 0.05, copper: 20, aluminum: 40 } },
    'Smartwatch': { weight: 0.05, lifespan: 4, value: 400, materials: { lead: 0.0001, mercury: 0, plastic: 0.02, gold: 0.02, silver: 0.1, copper: 2, aluminum: 5 } },
    'LED Bulb': { weight: 0.1, lifespan: 5, value: 50, materials: { lead: 0.0005, mercury: 0, plastic: 0.05, gold: 0.001, silver: 0.005, copper: 5, aluminum: 40 } },
};

// Data for e-waste recycling centers in India
export const recyclingCenters: { [city: string]: RecyclingCenter[] } = {
    'Delhi': [{ name: 'E-Parisaran Pvt. Ltd.', address: 'Khasra No. 8/18/2, Near Mundka Industrial Area, Delhi', lat: 28.69, lng: 77.03 }, { name: 'Green-O-Tech India', address: 'Plot No. 45, Udyog Vihar Phase-IV, Gurgaon, Haryana', lat: 28.47, lng: 77.05 }],
    'Mumbai': [{ name: 'Eco-Recycling Ltd.', address: 'Plot No. R-287, T.T.C. Industrial Area, Rabale, Navi Mumbai', lat: 19.14, lng: 73.01 }, { name: 'E-Waste Recyclers India', address: 'Plot No. 17, Sector-1, Shiravane, Nerul, Navi Mumbai', lat: 19.03, lng: 73.02 }],
    'Bangalore': [{ name: 'E-Wardd', address: 'No. 30, Sabaripalya, Kaggalipura, Kanakapura Main Road, Bengaluru', lat: 12.80, lng: 77.53 }, { name: 'Saahas Zero Waste', address: 'No. 21, MCHS Colony, 5th C Cross, 16th Main, BTM Layout 2nd Stage, Bengaluru', lat: 12.91, lng: 77.61 }],
    'Chennai': [{ name: 'Green Era Recyclers', address: 'No. 2/222, Periyar Street, Medavakkam, Chennai', lat: 12.92, lng: 80.19 }],
    'Kolkata': [{ name: 'Hulladek Recycling Pvt Ltd', address: '1st Floor, 3, Raja Nabakrishna Street, Sovabazar, Kolkata', lat: 22.59, lng: 88.36 }],
    'Hyderabad': [{ name: 'Ramky E-Waste Recycling', address: 'Survey No. 27, Jawahar Nagar (Shameerpet), Medchal-Malkajgiri District, Hyderabad', lat: 17.51, lng: 78.58 }],
    'Pune': [{ name: 'Poona Waste Management Pvt. Ltd.', address: 'S. No. 14, Pimpri-Chinchwad Industrial Area, Near Auto Cluster, Pune', lat: 18.63, lng: 73.81 }, { name: 'Green-IT Recycling Center', address: 'Gate No. 140, Moshi-Alandi Road, Moshi, Pune', lat: 18.66, lng: 73.85 }, { name: 'Electro Fine', address: 'Plot No. B-3, MIDC, Bhosari, Pune', lat: 18.61, lng: 73.84 }]
};

