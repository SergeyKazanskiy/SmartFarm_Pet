import React from 'react';
import { cn } from "@/utils/cn";

interface CheckboxProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label?: string;
  disabled?: boolean;
}

export const Checkbox: React.FC<CheckboxProps> = ({ checked, onChange, label, disabled }) => {
	return (
		<label
			className={cn(
				'flex items-center gap-2 cursor-pointer select-none w-fit',
				disabled && 'cursor-not-allowed opacity-50'
			)}
		>
			<div className="relative w-5 h-5">
				<input
					type="checkbox"
					checked={checked}
					onChange={(e) => onChange(e.target.checked)}
					disabled={disabled}
					className="peer sr-only"
				/>
				<div
					className={cn(
						'w-full h-full border-2 border-slate-300 rounded bg-transparent transition-all duration-200 ease-in-out flex items-center justify-center peer-focus-visible:outline-2 peer-focus-visible:outline-input peer-focus-visible:outline-offset-2',
						checked && 'bg-primary border-primary'
					)}
				>
					{checked && (
						<svg viewBox="0 0 24 24" className="w-3.5 h-3.5 text-white">
							<path
								d="M20 6L9 17l-5-5"
								fill="none"
								stroke="currentColor"
								strokeWidth="3"
								strokeLinecap="round"
								strokeLinejoin="round"
							/>
						</svg>
					)}
				</div>
			</div>
			{label && <span className="text-sm text-inherit">{label}</span>}
		</label>
	);
};
