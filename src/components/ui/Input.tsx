

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  suffix?: string;
}

export function Input({ label, suffix, className = '', ...props }: InputProps) {
  return (
    <div className="input-group">
      {label && <label className="input-label">{label}</label>}
      <div className="input-wrapper">
        <input className={`input-field ${className}`} {...props} />
        {suffix && <span className="input-suffix">{suffix}</span>}
      </div>
    </div>
  );
}
