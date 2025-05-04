import './style.css';
import conv from '@tool/conv/time';
import Button from '@cmp/button';
import useDevices from './hook';

export default function Devices() {
    const [token, data, onClick] = useDevices();
    if (!token) return 'You have to be logged in to see the device list';
    if (data === true) return 'Loading data';
    if (data === false) return 'Loading failed';
    return <table className='cmp-devices'>
        <thead>
            <tr>
                <th colSpan={3}>Active Devices</th>
            </tr>
            <tr>
                <th>Device</th>
                <th>Last Activity</th>
                <th>Action</th>
            </tr>
        </thead>
        <tbody>
            {data.map(([device, lastActivity, tokenId, current], i) => {
                const deviceName = device ?? 'Unspecified';
                return <tr className={current ? 'active' : null} key={i}>
                    <td>{deviceName}</td>
                    <td>{conv('full', new Date(lastActivity))}</td>
                    <td><Button onClick={onClick(tokenId)}>Revoke</Button></td>
                </tr>;
            })}
        </tbody>
    </table>
}