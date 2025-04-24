export default function time(type, v=new Date()) {
	if (type === 'hm') {
		return hm(v);
	}
	return v;
};

function hm(v) {
	return v.toLocaleDateString('ru', {})
}