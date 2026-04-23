const VARIANTS = {
  green:  { bg: '#E1F5EE', color: '#0F6E56' },
  amber:  { bg: '#FAEEDA', color: '#854F0B' },
  red:    { bg: '#FCEBEB', color: '#A32D2D' },
  blue:   { bg: '#E6F1FB', color: '#185FA5' },
  gray:   { bg: '#f0f0ee', color: '#555' },
  purple: { bg: '#EEEDFE', color: '#534AB7' },
}

export default function StatusPill({ label, variant = 'gray' }) {
  const style = VARIANTS[variant] || VARIANTS.gray
  return (
    <span style={{
      display: 'inline-flex',
      alignItems: 'center',
      fontSize: 11,
      padding: '2px 8px',
      borderRadius: 20,
      fontWeight: 500,
      background: style.bg,
      color: style.color,
      whiteSpace: 'nowrap',
    }}>
      {label}
    </span>
  )
}
