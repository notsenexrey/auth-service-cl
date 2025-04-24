import axios from "axios";
import zAuth from "../store/auth";

const instance = axios.create({
	baseURL: 'http://localhost:3030',
	timeout: 10000,
	withCredentials: true,
});

{
	const options = {
		hour: '2-digit',
		minute: '2-digit',
		second: '2-digit',
	};
	const pre = cfg => {
		const token = zAuth.getState().token;
		console.log(`[${new Date().toLocaleDateString('ru', options)}] Request ${cfg.method.toUpperCase()} ${cfg.baseURL}${cfg.url}`);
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