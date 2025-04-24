import api from '@http/index';
import zAuth from '@store/auth';

export default function refresh() {
	return new Promise((resolve,reject) => {
		api.post('/auth/refresh')
		.then(res => {
			const token = res?.data?.token;
			if (!token) {
				zAuth.getState().dropToken();
				return reject('Ошибка получения токена');
			}
			zAuth.getState().setToken(token);
			resolve(token);
		})
		.catch(e => {
			zAuth.getState().dropToken();
			reject(e);
		});
	})
};
