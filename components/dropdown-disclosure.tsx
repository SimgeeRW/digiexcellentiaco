'use client';

import { useRef, useEffect, type ReactNode, type FC } from 'react';
import { motion, AnimatePresence, MotionConfig } from 'motion/react';
import { ChevronDown, X, ArrowUpRight, Store } from 'lucide-react';
import useMeasure from 'react-use-measure';


export interface MenuItem {
  id: string;
  name: string;
  description?: string;
  href: string;
  icon?: ReactNode;
  hasUpgrade?: boolean;
  disabled?: boolean;
  badge?: string;
}

interface DropdownDisclosureProps {
  items?: MenuItem[];
  label?: string;
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
}

const PayhipIcon = (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M6 3h9a5 5 0 0 1 0 10H9v8H6V3Zm3 3v4h6a2 2 0 1 0 0-4H9Z" />
  </svg>
);

const SelarIcon = (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 2 3 7v10l9 5 9-5V7l-9-5Zm0 3.2 6 3.3-6 3.3-6-3.3 6-3.3ZM6 11.9l4.5 2.5v4.2L6 16.1v-4.2Zm7.5 6.7v-4.2l4.5-2.5v4.2l-4.5 2.5Z" />
  </svg>
);


const DEFAULT_ITEMS: MenuItem[] = [
  {
    id: 'payhip',
    name: 'Payhip',
    description: 'Browse our Payhip store',
    href: 'https://payhip.com/DigiExcellentiaCo',
    icon: PayhipIcon,
  },
  {
    id: 'selar',
    name: 'Selar',
    description: 'Browse our Selar store',
    href: '#',
    icon: SelarIcon,
    disabled: true,
    badge: 'Coming soon',
  },
];

export const DropdownDisclosure: FC<DropdownDisclosureProps> = ({
  items = DEFAULT_ITEMS,
  label,
  isOpen,
  onOpenChange,
}) => {
  const itemList = items;
  const triggerLabel = label ?? 'Menu';

  const [ref, bounds] = useMeasure({ offsetSize: true });
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (!containerRef.current) return;
      if (!containerRef.current.contains(e.target as Node)) {
        onOpenChange(false);
      }
    }

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen, onOpenChange]);

  return (
    <MotionConfig
      transition={{
        type: 'spring',
        stiffness: 200,
        damping: 25,
        mass: 1,
      }}
    >
      <motion.div
        ref={containerRef}
        animate={{
          width: bounds.width > 0 ? bounds.width : 'auto',
          height: bounds.height > 0 ? bounds.height : 'auto',
        }}
        className="relative flex items-center justify-center overflow-hidden"
        style={{
          borderRadius: 16,
        }}
      >
        <div ref={ref} className="shrink-0">
          <AnimatePresence mode="popLayout" initial={false}>
            {!isOpen ? (
              <motion.button
                key="trigger"
                onClick={() => onOpenChange(true)}
                exit={{
                  opacity: 0,
                  transition: {
                    duration: 0,
                  },
                }}
                className="flex cursor-pointer items-center gap-2 rounded-xl px-2 py-1"
                style={{
                  background:
                    'color-mix(in oklab, var(--color-emerald-950) 90%, transparent)',
                }}
              >
                <motion.div
                  layout="position"
                  className="flex shrink-0 items-center justify-center rounded-full text-amber-50"
                  style={{
                    width: 40,
                    height: 40,
                  }}
                >
                  <Store size={22} />
                </motion.div>

                <motion.span
                  layout="position"
                  className="truncate text-base font-bold text-amber-50"
                >
                  {triggerLabel}
                </motion.span>

                <motion.div className="ml-4">
                  <ChevronDown className="h-6 w-6 text-amber-50" />
                </motion.div>
              </motion.button>
            ) : (
              <motion.div
                key="expanded"
                exit={{ opacity: 0, transition: { duration: 0.2 } }}
                className="flex flex-col items-center gap-3 p-2"
                style={{
                  background:
                    'color-mix(in oklab, var(--color-emerald-950) 90%, transparent)',
                }}
              >
                <motion.div
                  role="dialog"
                  aria-label="Navigation Menu"
                  className=""
                >
                  <div className="mb-3 flex items-center justify-between px-2">
                    <motion.span
                      layoutId="title"
                      className="text-lg font-bold text-amber-50"
                    >
                      {triggerLabel}
                    </motion.span>

                    <button
                      onClick={() => onOpenChange(false)}
                      aria-label="Close menu"
                      title="Close menu"
                      className="flex h-7 w-7 items-center justify-center rounded-full bg-white/15 transition-opacity hover:opacity-80"
                    >
                      <X className="h-5 w-5 text-amber-50" />
                    </button>
                  </div>

                  <div className="flex flex-col gap-1">
                    {itemList.map((m) => (
                      <motion.a
                        key={m.id}
                        href={m.disabled ? undefined : m.href}
                        onClick={() => !m.disabled && onOpenChange(false)}
                        whileTap={m.disabled ? undefined : { scale: 0.97 }}
                        aria-disabled={m.disabled}
                        className={`group flex items-center justify-between gap-4 rounded-xl px-2 py-3 transition-colors sm:px-3 ${
                          m.disabled
                            ? 'cursor-not-allowed opacity-60'
                            : 'hover:bg-white/10'
                        }`}
                      >
                        <div className="flex min-w-0 flex-1 items-center gap-3 sm:gap-5">
                          {m.icon && (
                            <div className="flex shrink-0 items-center justify-center rounded-full border border-white/20 text-amber-50"
                              style={{
                                width: 40,
                                height: 40,
                              }}
                            >
                              {m.icon}
                            </div>
                          )}

                          <div className="min-w-0 flex-1 text-left">
                            <div
                              className="truncate text-base font-bold text-amber-50"
                              style={{
                                fontSize: 14,
                              }}
                            >
                              {m.name}
                            </div>
                            {m.description && (
                              <div className="truncate text-sm text-amber-50/70">
                                {m.description}
                              </div>
                            )}
                          </div>
                        </div>

                        {m.disabled ? (
                          m.badge && (
                            <div className="shrink-0 rounded-lg border border-white/30 px-2 py-1 text-sm font-semibold text-amber-50">
                              {m.badge}
                            </div>
                          )
                        ) : m.hasUpgrade ? (
                          <div className="flex items-center overflow-hidden rounded-lg border border-white/30 text-sm font-semibold text-amber-50">
                            <div className="border-r border-white/30 px-2 py-1">
                              <ArrowUpRight className="h-4 w-4 rounded-sm border-2 border-amber-50" />
                            </div>
                            <div className="px-2 py-1">Upgrade</div>
                          </div>
                        ) : (
                          <ArrowUpRight className="h-4 w-4 shrink-0 text-amber-50/70 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                        )}
                      </motion.a>
                    ))}
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </MotionConfig>
  );
};