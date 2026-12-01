import { cn } from "@/utils/cn";

interface ToggleProps {
	checked: boolean;
	onChange: (v: boolean) => void;
	label: string;
	icon?: React.ReactNode;
	className?: string;
}

export const Toggle = ({ checked, onChange, label, icon, className }: ToggleProps) => (
	<label className={cn(
		"group flex items-center gap-2 py-1 cursor-pointer select-none",
		className)}
	>
		{icon}
		<span className="flex-1 text-xs text-foreground opacity-70 transition-opacity duration-200 group-hover:opacity-100">
			{label}
		</span>

		<button
			type="button"
			role="switch"
			aria-checked={checked}
			onClick={() => onChange(!checked)}
			className="relative w-9 h-5 shrink-0 rounded-full bg-input border-none outline-none transition-colors duration-200 aria-checked:bg-primary after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:w-4 after:h-4 after:rounded-full after:bg-white after:transition-transform after:duration-150 after:ease-in-out aria-checked:after:translate-x-4"
		/>
	</label>
);
  