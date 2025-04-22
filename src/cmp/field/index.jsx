import def from './def';

export default function Field({ type, ...rest }) {
	const Cmp = def[type];
	if (!Cmp) return null;
	return <Cmp {...rest} />
};
