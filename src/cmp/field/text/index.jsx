export default function Text({ value, placeholder='Введите значение', onChange, disabled }) {
	return <input type='text' value={value} onChange={onChange} placeholder={placeholder} disabled={disabled} />
};
