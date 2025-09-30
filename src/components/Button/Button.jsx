export default function Button({children, onSelect, isSelected}) {
    console.log('Button Component Triggered')
    return (
        <li>
            <button className={isSelected ? 'active' : null}
            onClick={onSelect}>{children}</button>
        </li>
    )
}