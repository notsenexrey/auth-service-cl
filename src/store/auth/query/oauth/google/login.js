import api from '@http/index';
import zAuth from '@store/auth';

export default function login() {
	return new Promise((resolve,reject) => {
		api.post('/auth/oauth/google')
		.then(res => {
			const token = res?.data?.token;
			if (!token) return reject('Ошибка получения токена');
			zAuth.getState().setToken(token);
			resolve(token);
		})
		.catch(reject);
	})
};