'use client';

import { useState, useMemo } from 'react';
import { deviceData, recyclingCenters, userData, type Device, type DeviceType, type User } from '@/lib/data';

// Define a type for the props
interface IconProps {
    className?: string;
}

// --- ICONS (as components) ---
const AnalysisIcon = ({ className }: IconProps) => <svg xmlns="http://www.w3.org/2000/svg" className={`h-6 w-6 ${className}`} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>;
const NewsIcon = ({ className }: IconProps) => <svg xmlns="http://www.w3.org/2000/svg" className={`h-6 w-6 ${className}`} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 12h6m-1 8h.01" /></svg>;
const MapIcon = ({ className }: IconProps) => <svg xmlns="http://www.w3.org/2000/svg" className={`h-6 w-6 ${className}`} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>;
const ProfileIcon = ({ className }: IconProps) => <svg xmlns="http://www.w3.org/2000/svg" className={`h-6 w-6 ${className}`} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>;
const LogoutIcon = ({ className }: IconProps) => <svg xmlns="http://www.w3.org/2000/svg" className={`h-6 w-6 ${className}`} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" /></svg>;
const MenuIcon = ({ className }: IconProps) => <svg xmlns="http://www.w3.org/2000/svg" className={`h-6 w-6 ${className}`} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" /></svg>;

// --- New Animated Background Component ---
const AnimatedTechBackground = () => {
    const icons = useMemo(() => [
        // Smartphone Icon
        () => <svg xmlns="http://www.w3.org/2000/svg" className="h-full w-full" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M12 18h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" /></svg>,
        // Chip Icon
        () => <svg xmlns="http://www.w3.org/2000/svg" className="h-full w-full" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M12 6V4m0 16v-2M8 8l-2-2m10 0l2-2M8 16l-2 2m10 0l2 2" /></svg>,
        // Battery Icon
        () => <svg xmlns="http://www.w3.org/2000/svg" className="h-full w-full" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>,
    ], []);

    const bubbles = useMemo(() => Array.from({ length: 25 }).map((_, i) => {
        const Icon = icons[i % icons.length];
        const style = {
            left: `${Math.random() * 100}vw`,
            animationDuration: `${20 + Math.random() * 20}s`,
            animationDelay: `${Math.random() * 15}s`,
            transform: `scale(${0.2 + Math.random() * 0.5})`,
            '--sway': Math.random() * 2 - 1,
        } as React.CSSProperties;
        return <div key={i} className="floating-icon" style={style}><Icon/></div>;
    }), [icons]);

    return <div className="background-container">{bubbles}</div>;
};


// --- Child Components for Different Views ---

const AnalysisDashboard = () => {
    const [userDevices, setUserDevices] = useState<Device[]>([]);
    const [deviceType, setDeviceType] = useState<DeviceType>('Smartphone');
    const [deviceAge, setDeviceAge] = useState<number | string>(1);

    const handleAddDevice = () => {
        const newDevice: Device = { id: Date.now(), type: deviceType, age: Number(deviceAge) || 0 };
        setUserDevices([...userDevices, newDevice]);
    };
    
    const handleRemoveDevice = (id: number) => setUserDevices(userDevices.filter(device => device.id !== id));

    const analysis = useMemo(() => {
        if (userDevices.length === 0) return null;
        const totals = {
            totalWeight: 0, totalValue: 0,
            totalHazardousMaterials: { lead: 0, mercury: 0 },
            totalRecoverableMaterials: { plastic: 0, gold: 0, silver: 0, copper: 0, aluminum: 0 }
        };
        userDevices.forEach(device => {
            const data = deviceData[device.type];
            if (data) {
                totals.totalWeight += data.weight;
                totals.totalValue += data.value;
                Object.keys(totals.totalHazardousMaterials).forEach(key => {
                    const materialKey = key as keyof typeof totals.totalHazardousMaterials;
                    totals.totalHazardousMaterials[materialKey] += data.materials[materialKey] || 0
                });
                Object.keys(totals.totalRecoverableMaterials).forEach(key => {
                    const materialKey = key as keyof typeof totals.totalRecoverableMaterials;
                    totals.totalRecoverableMaterials[materialKey] += data.materials[materialKey] || 0
                });
            }
        });
        return totals;
    }, [userDevices]);

    return (
        <div>
            <h1 className="text-3xl font-bold text-gray-800 mb-6">Analysis Dashboard</h1>
            <main className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-1 space-y-8">
                    {/* Add Device Card */}
                    <div className="card p-6">
                         <h2 className="text-2xl font-semibold text-gray-700 border-b pb-3 mb-4">Add Your Devices</h2>
                         <div className="space-y-4">
                             <div>
                                 <label htmlFor="device-type" className="block text-sm font-medium text-gray-700">Device Type</label>
                                 <select id="device-type" value={deviceType} onChange={(e) => setDeviceType(e.target.value as DeviceType)} className="mt-1 block w-full bg-gray-100 border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-green-500 focus:border-green-500 sm:text-sm">
                                     {Object.keys(deviceData).map(type => <option key={type}>{type}</option>)}
                                 </select>
                             </div>
                             <div>
                                 <label htmlFor="device-age" className="block text-sm font-medium text-gray-700">Age (in years)</label>
                                 <input type="number" id="device-age" value={deviceAge} onChange={(e) => setDeviceAge(e.target.value)} min="0" className="mt-1 block w-full bg-gray-100 border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-green-500 focus:border-green-500 sm:text-sm" />
                             </div>
                             <button onClick={handleAddDevice} className="w-full bg-green-600 text-white font-semibold py-2 px-4 rounded-lg hover:bg-green-700 transition-colors duration-300 shadow">Add Device</button>
                         </div>
                    </div>
                    {/* Device List Card */}
                    <div className="card p-6">
                        <h2 className="text-2xl font-semibold text-gray-700 border-b pb-3 mb-4">Your Device List</h2>
                        <div className="space-y-3 max-h-80 overflow-y-auto">
                            {userDevices.length > 0 ? (
                                userDevices.map(device => (
                                    <div key={device.id} className="flex justify-between items-center bg-gray-50 p-2 rounded-md fade-in">
                                        <span>{device.type} ({device.age} {device.age > 1 ? 'yrs' : 'yr'})</span>
                                        <button onClick={() => handleRemoveDevice(device.id)} className="text-red-500 hover:text-red-700 font-bold">✕</button>
                                    </div>
                                ))
                            ) : (
                                <p className="text-gray-500 italic">Your added devices will appear here...</p>
                            )}
                        </div>
                    </div>
                </div>
                <div className="lg:col-span-2 space-y-8">
                    {!analysis ? (
                         <div className="card p-8 text-center flex flex-col justify-center items-center h-full">
                            <AnalysisIcon className="w-16 h-16 text-green-300 mb-4" />
                            <h3 className="text-2xl mt-4 font-semibold text-gray-700">Your Analysis Awaits</h3>
                            <p className="text-gray-500 mt-2">Add devices to see your e-waste analysis and predictions.</p>
                        </div>
                    ) : (
                        <div className="fade-in space-y-8">
                            {/* Analysis Cards */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="card p-6 flex items-center space-x-4">
                                    <div className="bg-green-100 p-3 rounded-full"><svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 17l4 4 4-4m-4-5v9"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7l-4-4-4 4m4 5V3"></path></svg></div>
                                    <div><p className="text-sm text-gray-500">Total E-Waste Weight</p><p className="text-2xl font-bold text-gray-800">{analysis.totalWeight.toFixed(2)} kg</p></div>
                                </div>
                                <div className="card p-6 flex items-center space-x-4">
                                    <div className="bg-blue-100 p-3 rounded-full"><svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg></div>
                                    <div><p className="text-sm text-gray-500">Potential Recyclable Value</p><p className="text-2xl font-bold text-gray-800">₹{analysis.totalValue.toLocaleString('en-IN')}</p></div>
                                </div>
                            </div>
                            {/* Materials Breakdowns */}
                            <div className="card p-6"><h3 className="text-xl font-semibold text-gray-700 mb-4">Hazardous Material Breakdown</h3><div className="space-y-3">{Object.entries(analysis.totalHazardousMaterials).map(([material, amount]) => (<div key={material} className="flex justify-between items-center bg-red-50 p-2 rounded-lg"><span className="capitalize font-medium text-red-800">{material}</span><span className="font-bold text-red-900">{(amount * 1000).toFixed(2)} g</span></div>))}</div></div>
                            <div className="card p-6"><h3 className="text-xl font-semibold text-gray-700 mb-4">Estimated Recoverable Materials</h3><div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center"><div className="p-2 rounded-lg bg-yellow-50"><p className="text-xl md:text-2xl font-bold text-yellow-600">{analysis.totalRecoverableMaterials.gold.toFixed(2)} g</p><p className="text-sm text-gray-500">Gold</p></div><div className="p-2 rounded-lg bg-gray-100"><p className="text-xl md:text-2xl font-bold text-gray-600">{analysis.totalRecoverableMaterials.silver.toFixed(2)} g</p><p className="text-sm text-gray-500">Silver</p></div><div className="p-2 rounded-lg bg-orange-50"><p className="text-xl md:text-2xl font-bold text-orange-600">{(analysis.totalRecoverableMaterials.copper / 1000).toFixed(2)} kg</p><p className="text-sm text-gray-500">Copper</p></div><div className="p-2 rounded-lg bg-blue-50"><p className="text-xl md:text-2xl font-bold text-blue-500">{(analysis.totalRecoverableMaterials.aluminum / 1000).toFixed(2)} kg</p><p className="text-sm text-gray-500">Aluminum</p></div><div className="p-2 rounded-lg bg-green-50 col-span-2 md:col-span-4"><p className="text-xl md:text-2xl font-bold text-green-600">{analysis.totalRecoverableMaterials.plastic.toFixed(2)} kg</p><p className="text-sm text-gray-500">Plastics</p></div></div></div>
                            <div className="card p-6"><h3 className="text-xl font-semibold text-gray-700 mb-4">Lifecycle Prediction</h3><p className="text-sm text-gray-500 mb-4">Estimated time until devices reach end-of-life.</p><ul className="space-y-2 list-disc list-inside">{userDevices.map(device => { const data = deviceData[device.type]; const remaining = data ? Math.max(0, data.lifespan - device.age) : 0; return <li key={device.id}><strong>{device.type}:</strong> Reaches end-of-life in approx. <strong>{remaining} {remaining === 1 ? 'year' : 'years'}</strong>.</li>})}</ul></div>
                        </div>
                    )}
                </div>
            </main>
        </div>
    );
};

const NewsFeed = () => (
    <div>
        <h1 className="text-3xl font-bold text-gray-800 mb-6">E-Waste News & Updates</h1>
        <div className="space-y-6">
            <div className="card p-6">
                <h2 className="text-xl font-semibold text-green-700">India&apos;s New E-Waste Rules 2023: What You Need to Know</h2>
                <p className="text-gray-600 mt-2">The government has introduced stricter regulations for producers and recyclers to enhance the circular economy and ensure environmentally sound management of e-waste.</p>
                <p className="text-sm text-gray-400 mt-4">October 5, 2025</p>
            </div>
            <div className="card p-6">
                <h2 className="text-xl font-semibold text-green-700">Urban Mining: The Untapped Potential of E-Waste in Metros</h2>
                <p className="text-gray-600 mt-2">A recent study highlights that cities like Mumbai and Bangalore could recover tonnes of precious metals like gold and silver from discarded electronics, creating a new revenue stream.</p>
                <p className="text-sm text-gray-400 mt-4">September 28, 2025</p>
            </div>
        </div>
    </div>
);

const FindCenter = () => {
    const [selectedCity, setSelectedCity] = useState('');
    return(
        <div>
            <h1 className="text-3xl font-bold text-gray-800 mb-6">Find E-Waste Centers</h1>
            <div className="card p-6">
                <div className="mb-4">
                    <label htmlFor="city-selector" className="block text-sm font-medium text-gray-700">Select your city</label>
                    <select id="city-selector" value={selectedCity} onChange={(e) => setSelectedCity(e.target.value)} className="mt-1 block w-full md:w-1/2 bg-gray-100 border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-green-500 focus:border-green-500 sm:text-sm">
                        <option value="">-- Choose a City --</option>
                        {Object.keys(recyclingCenters).map(city => <option key={city} value={city}>{city}</option>)}
                    </select>
                </div>
                <div className="p-4 bg-gray-50 rounded-lg min-h-[200px]">
                    {selectedCity && recyclingCenters[selectedCity as keyof typeof recyclingCenters] ? (
                        <div className="space-y-4">
                            {recyclingCenters[selectedCity as keyof typeof recyclingCenters].map(center => {
                                const mapUrl = `https://www.google.com/maps?q=${center.lat},${center.lng}`;
                                return (
                                    <div key={center.name} className="flex flex-col sm:flex-row justify-between sm:items-center p-2 rounded-md hover:bg-gray-100">
                                        <div>
                                            <h4 className="font-semibold text-gray-800">{center.name}</h4>
                                            <p className="text-sm text-gray-600">{center.address}</p>
                                        </div>
                                        <a href={mapUrl} target="_blank" rel="noopener noreferrer" className="mt-2 sm:mt-0 ml-auto sm:ml-4 inline-block bg-blue-500 text-white text-sm font-semibold py-2 px-4 rounded-lg hover:bg-blue-600 transition-colors duration-300 shadow-sm text-center">View on Map</a>
                                    </div>
                                );
                            })}
                        </div>
                    ) : <p className="text-gray-500 italic">Select a city to see authorized recyclers.</p>}
                </div>
            </div>
        </div>
    );
};

const Profile = ({ user, onLogout }: { user: User | null; onLogout: () => void }) => {
    if (!user) return null;

    return (
        <div className="space-y-8">
            <h1 className="text-3xl font-bold text-gray-800">Your Profile</h1>
            <div className="card p-8 text-center">
                <div className="w-24 h-24 mx-auto bg-gray-200 rounded-full flex items-center justify-center mb-4">
                    <ProfileIcon className="w-12 h-12 text-gray-500" />
                </div>
                <h2 className="text-2xl font-semibold">{user.name}</h2>
                <p className="text-gray-600">{user.email}</p>
                <p className="text-sm text-gray-500 mt-1">Member since {user.memberSince}</p>
                <button onClick={onLogout} className="mt-6 bg-red-500 text-white font-semibold py-2 px-6 rounded-lg hover:bg-red-600 transition-colors duration-300">Log Out</button>
            </div>
            <div className="card p-6">
                <h3 className="text-xl font-semibold text-gray-700 mb-4">Personalized Suggestions</h3>
                <ul className="space-y-3 list-disc list-inside text-gray-600">
                    <li>Consider donating your old laptop to a local school or charity.</li>
                    <li>Did you know? Your smartphone contains enough gold to make a small ring.</li>
                    <li>Check with your municipality for upcoming e-waste collection drives in your area.</li>
                    <li>Before recycling, ensure you have wiped all personal data from your devices.</li>
                </ul>
            </div>
        </div>
    );
};

// --- Auth Component ---
const AuthPage = ({ onLogin }: { onLogin: (user: User) => void }) => {
    const [isLoginView, setIsLoginView] = useState(true);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setError('');

        const user = userData[email];
        // In a real app, you would compare a hashed password. This is for demonstration only.
        if (user && user.password_hint === password) {
            onLogin(user);
        } else {
            setError('Invalid email or password.');
        }
    };

    return (
        <div className="min-h-screen flex flex-col justify-center items-center p-4 relative overflow-hidden">
            <div className="max-w-md w-full mx-auto z-10">
                <h1 className="text-4xl font-bold text-white text-center [text-shadow:_0_2px_4px_rgb(0_0_0_/_40%)]">E-Waste Dashboard</h1>
                <p className="text-center text-green-100 mt-2 mb-8 [text-shadow:_0_1px_2px_rgb(0_0_0_/_30%)]">Welcome! Please log in or sign up to continue.</p>
            </div>
            <div className="max-w-sm w-full bg-white/60 backdrop-blur-md p-8 rounded-xl shadow-lg z-10">
                <h2 className="text-2xl font-bold text-center text-gray-800 mb-6">{isLoginView ? 'Log In' : 'Sign Up'}</h2>
                <form onSubmit={handleSubmit} className="space-y-4">
                    {error && <p className="text-red-500 text-sm text-center">{error}</p>}
                    <div>
                        <label className="text-sm font-medium text-gray-700">Email Address</label>
                        <input type="email" value={email} onChange={e => setEmail(e.target.value)} required className="w-full mt-1 p-2 border border-gray-300 rounded-md shadow-sm focus:ring-green-500 focus:border-green-500 bg-white/70" />
                    </div>
                    <div>
                        <label className="text-sm font-medium text-gray-700">Password</label>
                        <input type="password" value={password} onChange={e => setPassword(e.target.value)} required className="w-full mt-1 p-2 border border-gray-300 rounded-md shadow-sm focus:ring-green-500 focus:border-green-500 bg-white/70" />
                    </div>
                    <button type="submit" className="w-full bg-green-600 text-white font-semibold py-2 rounded-lg hover:bg-green-700 transition-colors duration-300">{isLoginView ? 'Log In' : 'Create Account'}</button>
                </form>
                <p className="text-center text-sm text-gray-600 mt-4">
                    {isLoginView ? "Don't have an account?" : "Already have an account?"}
                    <button onClick={() => { setIsLoginView(!isLoginView); setError(''); }} className="font-medium text-green-700 hover:underline ml-1">
                        {isLoginView ? 'Sign Up' : 'Log In'}
                    </button>
                </p>
                 <div className="text-xs text-center text-gray-500 mt-4">
                    <p>Demo credentials:</p>
                    <p>Email: demo@user.com | Pass: password123</p>
                </div>
            </div>
        </div>
    );
};

// --- Main App Layout with Sidebar ---
const AppLayout = ({ user, onLogout }: { user: User | null; onLogout: () => void }) => {
    const [activeView, setActiveView] = useState('analysis');
    const [isSidebarOpen, setSidebarOpen] = useState(false);

    const NavLink = ({ view, icon, children }: { view: string; icon: React.ReactNode; children: React.ReactNode }) => (
        <li onClick={() => { setActiveView(view); setSidebarOpen(false); }} className={`flex items-center space-x-3 p-3 rounded-lg cursor-pointer transition-colors ${activeView === view ? 'bg-green-600 text-white' : 'hover:bg-green-100 text-gray-700'}`}>
            {icon}
            <span className="font-medium">{children}</span>
        </li>
    );

    const renderView = () => {
        switch (activeView) {
            case 'analysis': return <AnalysisDashboard />;
            case 'news': return <NewsFeed />;
            case 'centers': return <FindCenter />;
            case 'profile': return <Profile user={user} onLogout={onLogout} />;
            default: return <AnalysisDashboard />;
        }
    };
    
    return (
        <div className="flex h-screen bg-transparent relative">
            {/* Main Content */}
            <div className="flex-1 flex flex-col overflow-hidden">
                <header className="lg:hidden bg-white/60 backdrop-blur-md shadow-sm p-4 flex justify-between items-center z-10">
                    <h1 className="text-xl font-bold text-green-700">E-Waste Hub</h1>
                    <button onClick={() => setSidebarOpen(!isSidebarOpen)}>
                        <MenuIcon />
                    </button>
                </header>
                <main className="flex-1 overflow-x-hidden overflow-y-auto bg-transparent p-4 md:p-8">
                    {renderView()}
                </main>
            </div>

            {/* Sidebar */}
            <aside className={`absolute right-0 top-0 h-full lg:relative z-20 bg-white/60 backdrop-blur-md border-l border-white/30 w-64 p-4 transform ${isSidebarOpen ? 'translate-x-0' : 'translate-x-full'} lg:translate-x-0 transition-transform duration-300 ease-in-out`}>
                <h2 className="text-2xl font-bold text-green-700 mb-8">E-Waste Hub</h2>
                <nav>
                    <ul className="space-y-2">
                        <NavLink view="analysis" icon={<AnalysisIcon />}>Analysis</NavLink>
                        <NavLink view="news" icon={<NewsIcon />}>News</NavLink>
                        <NavLink view="centers" icon={<MapIcon />}>Find Centers</NavLink>
                        <NavLink view="profile" icon={<ProfileIcon />}>Profile</NavLink>
                    </ul>
                </nav>
                <div className="absolute bottom-4 left-4 right-4">
                     <button onClick={onLogout} className="w-full flex items-center space-x-3 p-3 rounded-lg cursor-pointer hover:bg-red-100 text-red-600 transition-colors">
                        <LogoutIcon />
                        <span className="font-medium">Logout</span>
                    </button>
                </div>
            </aside>
        </div>
    );
};

// --- Page Entry Point ---
export default function EWasteDashboardPage() {
    const [currentUser, setCurrentUser] = useState<User | null>(null);

    const handleLogin = (user: User) => {
        setCurrentUser(user);
    };
    const handleLogout = () => {
        setCurrentUser(null);
    };
    
    return (
        <>
            <AnimatedTechBackground />
            <style jsx global>{`
                body { font-family: 'Inter', sans-serif; color: #1f2937; background-color: #e6f7f0; }
                .background-container {
                    position: fixed;
                    top: 0;
                    left: 0;
                    width: 100%;
                    height: 100%;
                    z-index: -1;
                    overflow: hidden;
                    background: linear-gradient(45deg, #e6f7f0, #d1fae5, #a7f3d0, #6ee7b7);
                }
                .floating-icon {
                    position: absolute;
                    bottom: -100px;
                    width: 80px;
                    height: 80px;
                    color: rgba(255, 255, 255, 0.25);
                    animation: floatUp linear infinite;
                }
                @keyframes floatUp {
                    0% {
                        transform: translateY(0) rotate(0deg);
                        opacity: 0;
                    }
                    10% {
                        opacity: 1;
                    }
                    90% {
                        opacity: 1;
                    }
                    100% {
                        transform: translateY(-120vh) rotate(360deg) translateX(calc(var(--sway) * 100px));
                        opacity: 0;
                    }
                }
                .card { background-color: rgba(255, 255, 255, 0.6); backdrop-filter: blur(12px); border: 1px solid rgba(255,255,255,0.3); border-radius: 0.75rem; box-shadow: 0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1); transition: all 0.3s ease-in-out; }
                .card:hover { transform: translateY(-5px); box-shadow: 0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -2px rgb(0 0 0 / 0.1); }
                .fade-in { animation: fadeIn 0.5s ease-in-out; }
                @keyframes fadeIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
            `}</style>
            
            {currentUser ? <AppLayout user={currentUser} onLogout={handleLogout} /> : <AuthPage onLogin={handleLogin} />}
        </>
    );
}

