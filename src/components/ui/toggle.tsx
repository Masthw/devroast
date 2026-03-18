'use client';

import { Switch } from '@base-ui/react/switch';
import { createContext, forwardRef, type ReactNode, useContext, useState } from 'react';
import { tv, type VariantProps } from 'tailwind-variants';

const toggleRootVariants = tv({
  base: 'inline-flex items-center gap-3 cursor-pointer',
  variants: {
    size: {
      default: '',
      sm: '',
      lg: '',
    },
  },
  defaultVariants: {
    size: 'default',
  },
});

type ToggleRootVariant = VariantProps<typeof toggleRootVariants>['size'];

interface ToggleContextValue {
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
}

const ToggleContext = createContext<ToggleContextValue | null>(null);

function useToggleContext() {
  const context = useContext(ToggleContext);
  if (!context) {
    throw new Error('Toggle components must be used within a ToggleRoot');
  }
  return context;
}

interface ToggleRootProps {
  children: ReactNode;
  size?: ToggleRootVariant;
  checked?: boolean;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
  className?: string;
  id?: string;
}

const ToggleRoot = forwardRef<HTMLDivElement, ToggleRootProps>(
  ({ children, size, checked, defaultChecked, onChange, className, id }, ref) => {
    const [internalChecked, setInternalChecked] = useState(defaultChecked ?? false);
    const isControlled = checked !== undefined;
    const currentChecked = isControlled ? checked : internalChecked;

    const handleCheckedChange = (newChecked: boolean) => {
      if (!isControlled) {
        setInternalChecked(newChecked);
      }
      onChange?.(newChecked);
    };

    return (
      <ToggleContext.Provider
        value={{ checked: currentChecked, onCheckedChange: handleCheckedChange }}
      >
        <div ref={ref} className={toggleRootVariants({ size, className })} id={id}>
          {children}
        </div>
      </ToggleContext.Provider>
    );
  }
);
ToggleRoot.displayName = 'ToggleRoot';

interface ToggleSwitchProps {
  className?: string;
}

const ToggleSwitch = forwardRef<HTMLButtonElement, ToggleSwitchProps>(
  ({ className: _className, ...props }, ref) => {
    const { checked, onCheckedChange } = useToggleContext();

    return (
      <Switch.Root
        ref={ref}
        checked={checked}
        onCheckedChange={onCheckedChange}
        className="relative flex h-5.5 w-10 cursor-pointer rounded-full bg-border p-0.5 transition-colors data-checked:bg-primary"
        {...props}
      >
        <Switch.Thumb className="pointer-events-none block h-4 w-4 rounded-full bg-gray-500 shadow-lg ring-0 transition-transform data-checked:translate-x-4.5 data-checked:bg-black" />
      </Switch.Root>
    );
  }
);
ToggleSwitch.displayName = 'ToggleSwitch';

interface ToggleLabelProps {
  children?: ReactNode;
  className?: string;
}

const ToggleLabel = forwardRef<HTMLSpanElement, ToggleLabelProps>(
  ({ children, className }, ref) => {
    const { checked } = useToggleContext();

    if (!children) return null;

    return (
      <span
        ref={ref}
        className={`font-mono text-xs ${checked ? 'text-primary' : 'text-muted-foreground'} ${className ?? ''}`}
      >
        {children}
      </span>
    );
  }
);
ToggleLabel.displayName = 'ToggleLabel';

export { ToggleLabel, ToggleRoot, ToggleSwitch, toggleRootVariants };
