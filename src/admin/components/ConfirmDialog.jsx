import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react'
import { FiAlertTriangle, FiHelpCircle } from 'react-icons/fi'

const ConfirmCtx = createContext(null)

/**
 * Branded replacement for window.confirm.
 *   const confirm = useConfirm()
 *   if (!(await confirm({ title: 'Delete project?', message: '…', confirmText: 'Delete', danger: true }))) return
 */
export function ConfirmProvider({ children }) {
  const [dialog, setDialog] = useState(null)
  const resolver = useRef(null)
  const confirmBtn = useRef(null)

  const confirm = useCallback(
    (opts) =>
      new Promise((resolve) => {
        resolver.current = resolve
        setDialog({ title: 'Are you sure?', confirmText: 'Confirm', cancelText: 'Cancel', danger: false, ...opts })
      }),
    []
  )

  const close = useCallback((result) => {
    resolver.current?.(result)
    resolver.current = null
    setDialog(null)
  }, [])

  useEffect(() => {
    if (!dialog) return
    confirmBtn.current?.focus()
    const onKey = (e) => {
      if (e.key === 'Escape') close(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [dialog, close])

  return (
    <ConfirmCtx.Provider value={confirm}>
      {children}
      {dialog && (
        <div className="na-modal-bg na-confirm-bg" onMouseDown={(e) => e.target === e.currentTarget && close(false)}>
          <div className="na-confirm" role="alertdialog" aria-modal="true" aria-labelledby="na-confirm-title" aria-describedby="na-confirm-msg">
            <div className={`na-confirm-icon ${dialog.danger ? 'danger' : ''}`}>
              {dialog.icon || (dialog.danger ? <FiAlertTriangle /> : <FiHelpCircle />)}
            </div>
            <h3 id="na-confirm-title">{dialog.title}</h3>
            {dialog.message && <p id="na-confirm-msg">{dialog.message}</p>}
            <div className="na-confirm-actions">
              <button type="button" className="na-btn" onClick={() => close(false)}>{dialog.cancelText}</button>
              <button
                type="button"
                ref={confirmBtn}
                className={`na-btn ${dialog.danger ? 'na-btn-danger-solid' : 'na-primary'}`}
                onClick={() => close(true)}
              >
                {dialog.confirmText}
              </button>
            </div>
          </div>
        </div>
      )}
    </ConfirmCtx.Provider>
  )
}

// eslint-disable-next-line react-refresh/only-export-components
export const useConfirm = () => useContext(ConfirmCtx)
