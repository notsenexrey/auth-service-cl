import api from '@http/index';
import zAuth from '@store/auth';

export default function signup(login, password) {
	return new Promise((resolve,reject) => {
		api.post('/auth/register', { login, password })
		.then(res => {
			const token = res?.data?.token;
			if (!token) return reject('Ошибка получения токена');
			zAuth.getState().setToken(token);
			resolve(token);
		})
		.catch(reject);
	})
};
