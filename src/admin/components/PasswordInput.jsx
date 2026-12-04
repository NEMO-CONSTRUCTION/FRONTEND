import { useState } from 'react'
import { FiEye, FiEyeOff, FiLock } from 'react-icons/fi'

/** Password field with a show/hide (eye) button. Pass `withIcon` for the lock icon on the left. */
export default function PasswordInput({ withIcon = false, className = '', ...props }) {
  const [show, setShow] = useState(false)
  return (
    <div className={`na-pw ${withIcon ? 'na-pw-icon' : ''} ${className}`}>
      {withIcon && <FiLock className="na-input-icon" aria-hidden="true" />}
      <input {...props} type={show ? 'text' : 'password'} />
      <button
        type="button"
        className="na-pw-toggle"
        onClick={() => setShow((s) => !s)}
        aria-label={show ? 'Hide password' : 'Show password'}
        title={show ? 'Hide password' : 'Show password'}
        tabIndex={-1}
      >
        {show ? <FiEyeOff /> : <FiEye />}
      </button>
    </div>
  )
}
