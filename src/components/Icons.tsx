import type { SVGProps } from 'react';

type IconProps = Omit<SVGProps<SVGSVGElement>, 'children'> & {
  size?: number;
};

function iconProps(size: number, props: Omit<IconProps, 'size'>) {
  return {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.6,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    'aria-hidden': true,
    focusable: 'false' as const,
    ...props,
  };
}

export function ArrowUpRightIcon(props: IconProps) {
  const { size = 16, ...rest } = props;
  return (
    <svg {...iconProps(size, rest)}>
      <path d="M7 17 17 7" />
      <path d="M8.5 7H17v8.5" />
    </svg>
  );
}

export function ArrowRightIcon(props: IconProps) {
  const { size = 16, ...rest } = props;
  return (
    <svg {...iconProps(size, rest)}>
      <path d="M5 12h14" />
      <path d="m13 6 6 6-6 6" />
    </svg>
  );
}

export function ArrowDownIcon(props: IconProps) {
  const { size = 16, ...rest } = props;
  return (
    <svg {...iconProps(size, rest)}>
      <path d="M12 5v14" />
      <path d="m6 13 6 6 6-6" />
    </svg>
  );
}

export function ArrowUpIcon(props: IconProps) {
  const { size = 16, ...rest } = props;
  return (
    <svg {...iconProps(size, rest)}>
      <path d="M12 19V5" />
      <path d="m6 11 6-6 6 6" />
    </svg>
  );
}

export function MailIcon(props: IconProps) {
  const { size = 18, ...rest } = props;
  return (
    <svg {...iconProps(size, rest)}>
      <rect x="3" y="5" width="18" height="14" rx="3" />
      <path d="m4 7.5 7.1 5.2a1.5 1.5 0 0 0 1.8 0L20 7.5" />
    </svg>
  );
}

export function CopyIcon(props: IconProps) {
  const { size = 16, ...rest } = props;
  return (
    <svg {...iconProps(size, rest)}>
      <rect x="9" y="9" width="11" height="11" rx="2.5" />
      <path d="M5.5 15H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v.5" />
    </svg>
  );
}

export function CheckIcon(props: IconProps) {
  const { size = 16, ...rest } = props;
  return (
    <svg {...iconProps(size, rest)}>
      <path d="m5 12.5 4.4 4.3L19 7" />
    </svg>
  );
}

export function MenuIcon(props: IconProps) {
  const { size = 20, ...rest } = props;
  return (
    <svg {...iconProps(size, rest)}>
      <path d="M4 8h16" />
      <path d="M4 16h10" />
    </svg>
  );
}

export function CloseIcon(props: IconProps) {
  const { size = 20, ...rest } = props;
  return (
    <svg {...iconProps(size, rest)}>
      <path d="m6 6 12 12" />
      <path d="M18 6 6 18" />
    </svg>
  );
}

export function GithubIcon(props: IconProps) {
  const { size = 18, ...rest } = props;
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
      {...rest}
    >
      <path d="M12 2C6.48 2 2 6.58 2 12.23c0 4.52 2.87 8.35 6.84 9.71.5.09.68-.22.68-.49 0-.24-.01-1.05-.01-1.9-2.78.62-3.37-1.21-3.37-1.21-.45-1.18-1.11-1.49-1.11-1.49-.91-.64.07-.63.07-.63 1 .07 1.53 1.06 1.53 1.06.89 1.57 2.34 1.12 2.91.85.09-.66.35-1.12.63-1.37-2.22-.26-4.56-1.14-4.56-5.06 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.28 2.75 1.05a9.3 9.3 0 0 1 2.5-.34c.85 0 1.71.12 2.5.34 1.91-1.33 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.93-2.35 4.8-4.58 5.05.36.32.68.94.68 1.89 0 1.37-.01 2.47-.01 2.81 0 .27.18.59.69.49A10.24 10.24 0 0 0 22 12.23C22 6.58 17.52 2 12 2Z" />
    </svg>
  );
}
