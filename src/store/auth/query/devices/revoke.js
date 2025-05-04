import api from '@http/index';

export default function revoke(tokenId) {
    if (!tokenId) return Promise.reject('TokenID has to be specified');
	return new Promise((resolve,reject) => {
		api.post('/auth/revoke/' + tokenId)
		.then(res => resolve(res.data))
		.catch(reject);
	})
};
