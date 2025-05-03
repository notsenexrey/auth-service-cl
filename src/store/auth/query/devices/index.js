import api from '@http/index';

export default function devices() {
	return new Promise((resolve,reject) => {
		api.post('/auth/devices')
		.then(res => resolve(res.data))
		.catch(reject);
	})
};
