import React, { useState } from 'react';

const Settings: React.FC = () => {
    const [userData, setUserData] = useState({
        name: '',
        email: '',
        notificationsEnabled: true,
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value, type, checked } = e.target;
        setUserData({
            ...userData,
            [name]: type === 'checkbox' ? checked : value,
        });
    };

    const handleSave = () => {
        // Logic to save user settings
        console.log('User settings saved:', userData);
    };

    return (
        <div className="settings-container">
            <h1>Settings</h1>
            <div className="settings-form">
                <label>
                    Name:
                    <input
                        type="text"
                        name="name"
                        value={userData.name}
                        onChange={handleChange}
                    />
                </label>
                <label>
                    Email:
                    <input
                        type="email"
                        name="email"
                        value={userData.email}
                        onChange={handleChange}
                    />
                </label>
                <label>
                    Enable Notifications:
                    <input
                        type="checkbox"
                        name="notificationsEnabled"
                        checked={userData.notificationsEnabled}
                        onChange={handleChange}
                    />
                </label>
                <button onClick={handleSave}>Save Settings</button>
            </div>
        </div>
    );
};

export default Settings;