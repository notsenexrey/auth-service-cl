import { useState } from 'react';
import Field from '@cmp/field';
import Button from '@cmp/button';
import useForm from './use/index';
import zAuth from '../../store/auth';

export default function Auth() {
	const {login, password, submit, wait} = useForm();
	const token = zAuth(s => s.token);
	return <form>
		<span><b>Token loaded: </b> {token ? 'yes' : 'no'}</span><br/>
		<Field type='text' placeholder='Enter login' {...login} disabled={wait} />
		<Field type='password' placeholder='Enter password' {...password} disabled={wait} />
		<div className='inline'>
			<Button onClick={submit}>Log in</Button>
			<Button>Sign up</Button>
		</div>
	</form>
};
