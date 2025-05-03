import './App.css';
import Page from './page';
import Devices from './cmp/devices';
import zAuth from './store/auth';

const App = () => {
	zAuth.getState().loadToken();
	console.log('Загружен токен из памяти');
	return <>
		<Page type='auth'/>
		<Devices />
	</>
};

export default App;