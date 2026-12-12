import { forwardRef } from 'react';

/**
 * Комонент одного OTP input 
 */

interface Props extends React.InputHTMLAttributes<HTMLInputElement> {
  status?: 'idle' | 'error';
}

export const CodeInput = forwardRef<HTMLInputElement, Props>(({ status = 'idle', ...props }, ref) => (
  <input type="text" inputMode="numeric" required
    ref={ref} 
    maxLength={1}
    className="code-input w-10 h-10 md:w-11 md:h-11"
    style={{color: '#333', borderColor: '#d2691e'}}
    data-status={status}
    {...props}
  />
));

CodeInput.displayName = 'CodeInput';

