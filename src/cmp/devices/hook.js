import zAuth from '@store/auth';
import devices from '@store/auth/query/devices';
import revoke from '@store/auth/query/devices/revoke';
import { useState, useEffect } from 'react';

export default function useDevices() {
    const token = zAuth(s => s.token);
    const [data, setData] = useState(false);

    // remove the device from the list upon success (without actually refreshing it);
    const onRevoke = tokenId => {
        const i = data.findIndex(([,,_id]) => _id === tokenId);
        if (i === -1) return;
        const newData = data.filter((_, k) => i !== k);
        setData(newData);
    };

    // button onclick event;
    const onClick = tokenId => _ => {
        revoke(tokenId)
        .then(_ => onRevoke(tokenId))
        .catch(err => console.log('err', err));
    };

    // initial/on changed token fetching the devices list;
    useEffect(() => {
        setData(true);
        if (!token) return;
        devices()
        .then(setData)
        .catch(e => {
            console.log('devices err', e);
        });
    }, [token]);

    return [token, data, onClick];
}