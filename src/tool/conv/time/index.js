export default function time(type, v=new Date()) {
	return def[type]?.(v) ?? v;
};

function hm(v) {
	const h = v.getHours();
	const m = v.getMinutes();
	return [h, m].join(':');
}

function hms(v) {
	const s = v.getSeconds();
	return [hm(v), s].join(':');
}

function day(v) {
	const d = v.getDay();
	const mo = v.getMonth() + 1;
	const y = v.getFullYear();
	return [d,mo,y].join('/');
}

function full(v) {
	return [hms(v), day(v)].join(' - ');
}

const def = { hm, hms, day, full };