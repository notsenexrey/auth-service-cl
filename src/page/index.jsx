import def from './def';

export default function Page({ type }) {
	const Cmp = def[type];
	if (!Cmp) return null;
	return <Cmp />
};
