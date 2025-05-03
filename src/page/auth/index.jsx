import Field from '@cmp/field';
import Button from '@cmp/button';
import useForm from './use/index';
import zAuth from '../../store/auth';

export default function Auth() {
	const {err, login, logout, password, submit, signup, refresh, test, wait} = useForm();
	const token = zAuth(s => s.token);
	return <form>
		{err && <strong>Error: {err}<br/></strong>}
		<span><b>Token loaded: </b> {token ? 'yes' : 'no'}</span><br/>
		<Field type='text' placeholder='Enter login' {...login} disabled={wait} />
		<Field type='password' placeholder='Enter password' {...password} disabled={wait} />
		<div className='inline'>
			<Button onClick={submit}>Log in</Button>
			{token && <Button onClick={logout}>Log out</Button>}
			<Button onClick={signup}>Sign up</Button>
			<Button onClick={refresh}>Refresh</Button>
			<Button onClick={test}>Test</Button>
		</div>
	</form>
};
