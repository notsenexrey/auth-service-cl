import Field from '@cmp/field';
import Button from '@cmp/button';
import useForm from './use/index';
import zAuth from '../../store/auth';

export default function Auth() {
	const {err, login, google, link_google, logout, password, submit, signup, refresh, test, wait} = useForm();
	const token = zAuth(s => s.token);
	return <form>
		{err && <strong>Error: {err}<br/></strong>}
		<span><b>Token loaded: </b> {token ? 'yes' : 'no'}</span><br/>
		<Field type='text' placeholder='Enter login' {...login} disabled={wait} />
		<Field type='password' placeholder='Enter password' {...password} disabled={wait} />
		<div className='inline'>
			{!token && <Button onClick={submit}>Log in</Button>}
			{!token && <Button onClick={google}>Log in via Google</Button>}
			{!token && <Button onClick={signup}>Sign up</Button>}
			{token && <Button onClick={logout}>Log out</Button>}
			{token && <Button onClick={logout}>Link Google</Button>}
			{token && <Button onClick={refresh}>Refresh</Button>}
			<Button onClick={test}>Test</Button>
		</div>
	</form>
};
