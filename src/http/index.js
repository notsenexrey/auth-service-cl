import axios from "axios";
import zAuth from "../store/auth";
import time from '@tool/conv/time';
import refresh from '@store/auth/query/refresh';

const instance = axios.create({
	baseURL: 'http://localhost:3030',
	timeout: 10000,
	withCredentials: true,
});

{
	const pre = cfg => {
		console.log(`[${time('full')}] Request ${cfg.method.toUpperCase()} ${cfg.baseURL}${cfg.url}`);
		const token = zAuth.getState().token;
		if (!token) return cfg;
		cfg.headers.Authorization = 'Bearer ' + token;
		return cfg;
	};
	const onError = err => Promise.reject(err);
	instance.interceptors.request.use(pre, onError);
}

{
	const onSuccess = res => res;
	const onError = err => {
		const origin = err.config;
		if (err.status !== 401 || origin.refreshAttempted) return Promise.reject(err);
		origin.refreshAttempted = true;
		const token = zAuth.getState().token;
		if (!token) return Promise.reject(err);
		return new Promise((resolve, reject) => {
			refresh()
			.then(_ => resolve(instance(origin)))
			.catch(err => {
				console.log('refreshing failed in the interceptor', err);
				reject(err);
			})
		});
	};
	instance.interceptors.response.use(onSuccess, onError);
}

export default instance;