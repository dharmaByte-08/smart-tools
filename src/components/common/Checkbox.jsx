export function Checkbox({ label, id, className = '', ...props }) {
  const checkboxId = id || props.name
  return (
    <label htmlFor={checkboxId} className={`flex cursor-pointer items-center gap-2 text-sm ${className}`}>
      <input
        id={checkboxId}
        type="checkbox"
        className="focus-ring size-4 rounded border-slate-300 text-primary-600 dark:border-slate-600"
        {...props}
      />
      <span>{label}</span>
    </label>
  )
}