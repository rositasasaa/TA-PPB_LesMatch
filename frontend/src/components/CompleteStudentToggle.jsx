import { CheckCircle2, Loader2 } from 'lucide-react'

/**
 * HRD checkbox used on approved applications and on the student detail page.
 * Checking it only asks for confirmation; the parent performs the API call and
 * the checkbox stays unchecked until that action succeeds.
 */
export default function CompleteStudentToggle({
  checked = false,
  busy = false,
  disabled = false,
  onChange,
  hint = 'Jadwal tentor akan otomatis dikosongkan.',
}) {
  return (
    <label
      className={`complete-toggle ${checked ? 'complete-toggle--checked' : ''} ${
        disabled || busy ? 'complete-toggle--disabled' : ''
      }`}
    >
      <input
        type="checkbox"
        checked={checked}
        disabled={disabled || busy}
        onChange={(event) => onChange?.(event.target.checked)}
      />
      <span className="complete-toggle-body">
        <span className="complete-toggle-title">
          {busy ? (
            <Loader2 size={16} className="spin" aria-hidden="true" />
          ) : (
            <CheckCircle2 size={16} aria-hidden="true" />
          )}
          Tandai Selesai Les
        </span>
        <span className="complete-toggle-hint">{hint}</span>
      </span>
    </label>
  )
}
