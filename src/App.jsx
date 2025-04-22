import './App.css';
import Page from './page';
import zAuth from './store/auth';

const App = () => {
	zAuth.getState().loadToken();
	console.log('Загружен токен из памяти');
	return <Page type='auth'/>
};

export default App;