import { useState } from "react";

export default function useInput(initial='') {
	const [value, setValue] = useState(initial);
	const onChange = ev => setValue(ev.target.value);
	return {value, setValue, onChange};
};
