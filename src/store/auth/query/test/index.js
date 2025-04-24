import api from '@http/index';

export default function test() {
	return new Promise((resolve,reject) => {
		api.get('/test')
		.then(resolve)
		.catch(reject);
	})
};
