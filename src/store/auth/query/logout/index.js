import api from '@http/index';
import zAuth from '@store/auth';

export default function logout() {
	return new Promise((resolve,reject) => {
		api.post('/auth/logout')
		.then(_ => {
			zAuth.getState().dropToken();
			resolve();
		})
		.catch(reject);
	})
};