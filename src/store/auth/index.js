import { create } from "zustand";

const zAuth = create((set, get) => ({
	token: null,
	user: null,
	setToken: token => {
		localStorage.setItem('accessToken', token);
		set({ token });
	},
	loadToken: _ => {
		const token = localStorage.getItem('accessToken');
		set({ token });
	},
	dropToken: _ => {
		localStorage.removeItem('accessToken');
		setToken({ token: null });
	}
}));

export default zAuth;