const CATEGORIES = [
    { value: '', label: 'Любая' },
    { value: 'wisdom', label: 'Мудрость' },
    { value: 'life', label: 'Жизнь' },
    { value: 'love', label: 'Любовь' },
    { value: 'humor', label: 'Юмор' },
    { value: 'success', label: 'Успех' },
    { value: 'freedom', label: 'Свобода' },
];

const CategorySelect = ({ value, onChangeProp }) => {
    return (
        <label>
            Категория:{' '}
            <select value={value} onChange={(e) => onChangeProp(e.target.value)}>
                {CATEGORIES.map((cat) => (
                    <option key={cat.value || 'any'} value={cat.value}>
                    {cat.label}
                    </option>
                ))}
            </select>
        </label>
    );
};

export default CategorySelect;