import './style.css';
import devices from '@store/auth/query/devices';
import zAuth from '@store/auth';
import conv from '@tool/conv/time';
import { useState, useEffect } from 'react';

export default function Devices() {
    const token = zAuth(s => s.token);
    const [data, setData] = useState(false);
    useEffect(() => {
        setData(true);
        if (!token) return;
        devices()
        .then(setData)
        .catch(e => {
            console.log('devices err', e);
        });
    }, [token]);
    if (!token) return 'You have to be logged in to see the device list';
    if (data === true) return 'Loading data';
    if (data === false) return 'Loading failed';
    return <table className='cmp-devices'>
        <thead>
            <tr>
                <th colSpan={2}>Active Devices</th>
            </tr>
            <tr>
                <th>Device</th>
                <th>Last Activity</th>
            </tr>
        </thead>
        <tbody>
            {data.map(([device, lastActivity], i) => <tr key={i}>
                <td>{device ?? 'Unspecified'}</td>
                <td>{conv('full', new Date(lastActivity))}</td>
            </tr>)}
        </tbody>
    </table>
}