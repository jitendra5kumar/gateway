import React, { useState } from 'react';
import Card from '../ui/Card';
import Button from '../ui/Button';
import Input from '../ui/Input';
import { User, Shield, Bell, Key, LogOut, Eye, EyeOff, Save } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const SettingsModule = () => {
    const { user, logout } = useAuth();
    const [activeTab, setActiveTab] = useState('profile');
    const [showPassword, setShowPassword] = useState(false);

    // Form states
    const [profileData, setProfileData] = useState({
        name: user?.name || '',
        email: user?.email || '',
    });

    const [securityData, setSecurityData] = useState({
        currentPassword: '',
        newPassword: '',
        confirmPassword: '',
        twoFactor: user?.twoFactorEnabled || false
    });

    const tabs = [
        { id: 'profile', label: 'Profile Settings', icon: User },
        { id: 'security', label: 'Security & 2FA', icon: Shield },
        { id: 'api', label: 'API Configuration', icon: Key },
        { id: 'notifications', label: 'Notifications', icon: Bell },
    ];

    const handleProfileSubmit = (e) => {
        e.preventDefault();
        alert('Profile updated (mock)');
    };

    const handleSecuritySubmit = (e) => {
        e.preventDefault();
        alert('Security settings updated (mock)');
    };

    return (
        <div className="space-y-8">
            <h2 className="text-2xl font-bold text-slate-900">Account Settings</h2>

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                {/* Tabs Sidebar */}
                <div className="lg:col-span-1 space-y-1">
                    {tabs.map(tab => {
                        const Icon = tab.icon;
                        return (
                            <button
                                key={tab.id}
                                onClick={() => setActiveTab(tab.id)}
                                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${activeTab === tab.id
                                    ? 'bg-white border border-slate-200 text-primary-600 font-bold'
                                    : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900 border border-transparent'
                                    }`}
                            >
                                <Icon className="w-5 h-5" />
                                <span className="text-sm">{tab.label}</span>
                            </button>
                        );
                    })}
                    <div className="pt-4 mt-4 border-t border-slate-200">
                        <button
                            onClick={logout}
                            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-rose-500 hover:bg-rose-50 transition-all duration-200"
                        >
                            <LogOut className="w-5 h-5" />
                            <span className="text-sm font-bold">Logout Session</span>
                        </button>
                    </div>
                </div>

                {/* Content Area */}
                <div className="lg:col-span-3">
                    {activeTab === 'profile' && (
                        <Card className="animate-in fade-in slide-in-from-right-4 duration-300">
                            <h3 className="text-lg font-bold text-slate-900 mb-6">Profile Information</h3>
                            <form onSubmit={handleProfileSubmit} className="space-y-6">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="space-y-1">
                                        <label className="text-xs font-semibold text-slate-500 uppercase">Full Name</label>
                                        <Input
                                            value={profileData.name}
                                            onChange={(e) => setProfileData({ ...profileData, name: e.target.value })}
                                        />
                                    </div>
                                    <div className="space-y-1">
                                        <label className="text-xs font-semibold text-slate-500 uppercase">Email Address</label>
                                        <Input
                                            value={profileData.email}
                                            disabled
                                            className="bg-slate-50 cursor-not-allowed"
                                        />
                                        <p className="text-[10px] text-slate-400">Email cannot be changed.</p>
                                    </div>
                                    <div className="space-y-1">
                                        <label className="text-xs font-semibold text-slate-500 uppercase">Merchant ID</label>
                                        <Input value={user?.merchantId} disabled className="bg-slate-50 font-mono" />
                                    </div>
                                </div>
                                <div className="flex justify-end pt-4">
                                    <Button className="w-full sm:w-auto">
                                        <Save className="w-4 h-4 mr-2" />
                                        Save Changes
                                    </Button>
                                </div>
                            </form>
                        </Card>
                    )}

                    {activeTab === 'security' && (
                        <Card className="animate-in fade-in slide-in-from-right-4 duration-300 space-y-8">
                            <div>
                                <h3 className="text-lg font-bold text-slate-900 mb-6">Change Password</h3>
                                <form onSubmit={handleSecuritySubmit} className="space-y-6">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div className="space-y-1 md:col-span-2">
                                            <label className="text-xs font-semibold text-slate-500 uppercase">Current Password</label>
                                            <div className="relative">
                                                <Input
                                                    type={showPassword ? 'text' : 'password'}
                                                    placeholder="••••••••"
                                                    value={securityData.currentPassword}
                                                    onChange={(e) => setSecurityData({ ...securityData, currentPassword: e.target.value })}
                                                />
                                                <button
                                                    type="button"
                                                    onClick={() => setShowPassword(!showPassword)}
                                                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"
                                                >
                                                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                                                </button>
                                            </div>
                                        </div>
                                        <div className="space-y-1">
                                            <label className="text-xs font-semibold text-slate-500 uppercase">New Password</label>
                                            <Input type="password" placeholder="••••••••" />
                                        </div>
                                        <div className="space-y-1">
                                            <label className="text-xs font-semibold text-slate-500 uppercase">Confirm New Password</label>
                                            <Input type="password" placeholder="••••••••" />
                                        </div>
                                    </div>
                                    <Button className="w-full sm:w-auto">Update Password</Button>
                                </form>
                            </div>

                            <div className="pt-8 border-t border-slate-100">
                                <div className="flex justify-between items-start">
                                    <div>
                                        <h3 className="text-lg font-bold text-slate-900">Two-Factor Authentication</h3>
                                        <p className="text-sm text-slate-500">Secure your account with 2FA using an authenticator app.</p>
                                    </div>
                                    <div className={`relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border border-slate-200 transition-colors duration-200 focus:outline-none ring-offset-2 focus:ring-2 focus:ring-primary-500 ${securityData.twoFactor ? 'bg-primary-600' : 'bg-slate-100'}`} onClick={() => setSecurityData({ ...securityData, twoFactor: !securityData.twoFactor })}>
                                        <span className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white border border-slate-200 transition duration-200 ease-in-out ${securityData.twoFactor ? 'translate-x-5' : 'translate-x-0'}`} />
                                    </div>
                                </div>
                            </div>
                        </Card>
                    )}

                    {activeTab === 'api' && (
                        <Card className="animate-in fade-in slide-in-from-right-4 duration-300">
                            <h3 className="text-lg font-bold text-slate-900 mb-6">API Configuration</h3>
                            <div className="space-y-6">
                                <div className="space-y-2">
                                    <label className="text-xs font-semibold text-slate-500 uppercase">Public Key</label>
                                    <div className="flex gap-2">
                                        <Input value={user?.publicKey} disabled className="bg-slate-50 font-mono text-xs flex-1" />
                                        <Button variant="outline" size="sm">Copy</Button>
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-semibold text-slate-500 uppercase">Secret Key</label>
                                    <div className="flex gap-2 text-rose-500 bg-rose-50 p-4 rounded-xl text-sm border border-rose-100">
                                        <Shield className="w-5 h-5 flex-shrink-0" />
                                        <p>Commonly, secret keys are shown only once during generation. Rotate your keys regularly to maintain security.</p>
                                    </div>
                                    <div className="flex gap-2 mt-4">
                                        <Input value="••••••••••••••••••••••••••••••••" disabled className="bg-slate-50 font-mono text-xs flex-1" />
                                        <Button variant="outline" size="sm" className="border-slate-200">Regenerate</Button>
                                    </div>
                                </div>
                            </div>
                        </Card>
                    )}

                    {activeTab === 'notifications' && (
                        <Card className="animate-in fade-in slide-in-from-right-4 duration-300">
                            <h3 className="text-lg font-bold text-slate-900 mb-6">Notification Preferences</h3>
                            <div className="space-y-6">
                                {[
                                    { id: 'email-tx', label: 'Email for new transactions', desc: 'Get notified via email for every successful payment.' },
                                    { id: 'email-withdraw', label: 'Withdrawal status updates', desc: 'Alerts when your withdrawal is approved or rejected.' },
                                    { id: 'push-security', label: 'Security alerts', desc: 'Critical alerts about logins and key rotations.' },
                                ].map(pref => (
                                    <div key={pref.id} className="flex justify-between items-center py-2">
                                        <div>
                                            <h4 className="text-sm font-bold text-slate-900">{pref.label}</h4>
                                            <p className="text-xs text-slate-500">{pref.desc}</p>
                                        </div>
                                        <div className={`relative inline-flex h-5 w-10 flex-shrink-0 cursor-pointer rounded-full border border-slate-200 transition-colors duration-200 ${pref.id === 'push-security' ? 'bg-primary-600' : 'bg-slate-100'}`}>
                                            <span className={`pointer-events-none inline-block h-4 w-4 transform rounded-full bg-white border border-slate-200 transition duration-200 ${pref.id === 'push-security' ? 'translate-x-5' : 'translate-x-0'}`} />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </Card>
                    )}
                </div>
            </div>
        </div>
    );
};

export default SettingsModule;
