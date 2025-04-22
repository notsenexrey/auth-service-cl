export default function Secret({ value, placeholder, onChange, disabled }) {
	return <input type='password' value={value} placeholder={placeholder} onChange={onChange} disabled={disabled} />
};
