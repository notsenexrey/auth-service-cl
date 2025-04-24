import axios from "axios";
import zAuth from "../store/auth";
import time from '@tool/conv/time';

const instance = axios.create({
	baseURL: 'http://localhost:3030',
	timeout: 10000,
	withCredentials: true,
});

{
	const pre = cfg => {
		const token = zAuth.getState().token;
		console.log(`[${time('full')}] Request ${cfg.method.toUpperCase()} ${cfg.baseURL}${cfg.url}`);
		if (!token) return cfg;
		cfg.headers.Authorization = 'Bearer ' + token;
		return cfg;
	};
	const onError = err => {
		console.log(err);
		return Promise.reject(err);
	};
	instance.interceptors.request.use(pre, onError);
}

{
	const onSuccess = res => {
		console.log('ok');
		return res;
	};
	const onError = err => {
		console.log(err);
		return Promise.reject(err);
	};
	instance.interceptors.response.use(onSuccess, onError);
}

export default instance;