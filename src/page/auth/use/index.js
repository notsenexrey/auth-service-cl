import { useState, useEffect } from "react";
import useInput from '@cmp/field/hooks/input';
import loginFn from '@store/auth/query/login';
import logoutFn from '@store/auth/query/logout';
import signupFn from '@store/auth/query/signup';
import refreshFn from '@store/auth/query/refresh';
import testFn from '@store/auth/query/test';

export default function useAuth() {
	const [wait, setWait] = useState(false);
	const [err, setError] = useState('');
	const login = useInput();
	const password = useInput();

	useEffect(() => {
		setError('');
	}, [login.value, password.value]);

	const submit = ev => {
		setWait(true);
		ev.preventDefault();
		loginFn(login.value, password.value)
		.then(res => {
			console.log('авторизован');
		})
		.catch(e => {
			console.log('err', e);
			setError(e?.response?.data?.message ?? e.toString());
		})
		.finally(_ => setWait(false));
	};

	const logout = ev => {
		setWait(true);
		ev.preventDefault();
		logoutFn()
		.then(res => {
			console.log('разлогинен');
		})
		.catch(e => {
			console.log('err', e);
			setError(e?.response?.data?.message ?? e.toString());
		})
		.finally(_ => setWait(false));
	};

	const signup = ev => {
		setWait(true);
		ev.preventDefault();
		signupFn(login.value, password.value)
		.then(res => {
			console.log('зарегистрирован');
		})
		.catch(e => {
			console.log('err', e);
			setError(e?.response?.data?.message ?? e.toString());
		})
		.finally(_ => setWait(false));
	};

	const refresh = ev => {
		setWait(true);
		ev.preventDefault();
		refreshFn()
		.then(res => {
			console.log('токен обновлен');
		})
		.catch(e => {
			console.log('err', e);
			setError(e?.response?.data?.message ?? e.toString());
		})
		.finally(_ => setWait(false));
	};

	const test = ev => {
		ev.preventDefault();
		setWait(true);
		testFn()
		.then(res => {
			console.log('test/ok', res)
		})
		.catch(e => {
			console.log('test/error', e)
		})
		.finally(_ => setWait(false));
	};

	const google = ev => {
		ev.preventDefault();
		setWait(true);
		/*googleLogin()
		.then(res => {
			console.log('test/ok', res)
		})
		.catch(e => {
			console.log('test/error', e)
		})
		.finally(_ => setWait(false));
		*/
	};

	return {err, login, logout, google, password, submit, signup, refresh, test, wait}
};
