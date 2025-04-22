import { useState } from "react";
import useInput from '@cmp/field/hooks/input';
import loginFn from '@store/auth/query/login';
import zAuth from '@store/auth';

export default function useAuth() {
	const [wait, setWait] = useState(false);
	const login = useInput();
	const password = useInput();

	const submit = ev => {
		setWait(true);
		ev.preventDefault();
		loginFn(login.value, password.value)
		.then(res => {
			console.log('авторизован');
		})
		.catch(e => console.log('err', e))
		.finally(_ => setTimeout(() => {
			setWait(false);
		}, 1000));
	};

	return {login, password, submit, wait}
};
