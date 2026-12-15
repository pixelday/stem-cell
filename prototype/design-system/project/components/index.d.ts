import type * as React from 'react';

/** Prose: wraps rendered Markdown or MDX and styles every element inside it. */
export interface ProseProps extends React.HTMLAttributes<HTMLDivElement> {
  /** `md` (16px) for documentation and interface copy; `lg` (18px) for articles. @default 'md' */
  size?: 'md' | 'lg';
  /** The element to render. @default 'div' */
  as?: 'div' | 'article' | 'section' | 'main';
}
export declare function Prose(props: ProseProps): React.ReactElement;

/** Button: a Base UI button with Stem Cell's `button` recipe. */
export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** `solid` for the one main action of a view; `danger` for a destructive one. @default 'outline' */
  variant?: 'solid' | 'outline' | 'ghost' | 'danger';
  /** 32px, 40px or 48px tall. @default 'md' */
  size?: 'sm' | 'md' | 'lg';
  /** Keep a disabled button in the tab order. */
  focusableWhenDisabled?: boolean;
  /** Set to false when `render` supplies an element that is not a button, such as a link. @default true */
  nativeButton?: boolean;
  /** The element to render instead of a button, for example `<a href="/start" />`. */
  render?: React.ReactElement;
}
export declare function Button(props: ButtonProps): React.ReactElement;

/** Field.Root: groups a label, a control, a hint and an error, and sets their size. */
export interface FieldRootProps extends React.HTMLAttributes<HTMLDivElement> {
  /** The form field name. */
  name?: string;
  /** Control height: 32px, 40px or 48px. @default 'md' */
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  /** Force the invalid state, for an error that comes from the server. */
  invalid?: boolean;
  /** Return an error message, or null when the value is valid. */
  validate?: (value: unknown, formValues: Record<string, unknown>) => string | string[] | null | void | Promise<string | string[] | null | void>;
}
export interface FieldLabelProps extends React.LabelHTMLAttributes<HTMLLabelElement> {}
export interface FieldControlProps extends React.InputHTMLAttributes<HTMLInputElement> {}
export interface FieldDescriptionProps extends React.HTMLAttributes<HTMLParagraphElement> {}
export interface FieldErrorProps extends React.HTMLAttributes<HTMLDivElement> {
  /** The validity state this message answers, or `true` to show it whenever the field is invalid. */
  match?: boolean | keyof ValidityState;
}
/** Field: Base UI Field, styled by Stem Cell's `field` slot recipe. */
export declare const Field: {
  Root(props: FieldRootProps): React.ReactElement;
  Label(props: FieldLabelProps): React.ReactElement;
  Control(props: FieldControlProps): React.ReactElement;
  Description(props: FieldDescriptionProps): React.ReactElement;
  Error(props: FieldErrorProps): React.ReactElement;
};

/** Checkbox: a Base UI checkbox inside its label. */
export interface CheckboxProps {
  /** The visible label. Required. */
  children: React.ReactNode;
  name?: string;
  value?: string;
  checked?: boolean;
  defaultChecked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  /** Show a dash: some, not all, of a group is selected. */
  indeterminate?: boolean;
  disabled?: boolean;
  readOnly?: boolean;
  required?: boolean;
  className?: string;
}
export declare function Checkbox(props: CheckboxProps): React.ReactElement;

/** Switch: a Base UI switch inside its label, for a setting that applies at once. */
export interface SwitchProps {
  /** The visible label. Name the setting, not the action. Required. */
  children: React.ReactNode;
  name?: string;
  checked?: boolean;
  defaultChecked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  disabled?: boolean;
  readOnly?: boolean;
  required?: boolean;
  className?: string;
}
export declare function Switch(props: SwitchProps): React.ReactElement;

/** Callout: a boxed message in one of the five GitHub alert tones. */
export interface CalloutProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'title'> {
  /** @default 'note' */
  tone?: 'note' | 'tip' | 'important' | 'warning' | 'caution';
  /** Replaces the tone's default word. */
  title?: React.ReactNode;
}
export declare function Callout(props: CalloutProps): React.ReactElement;

declare global {
  interface Window {
    StemCell: {
      Prose: typeof Prose;
      Button: typeof Button;
      Field: typeof Field;
      Checkbox: typeof Checkbox;
      Switch: typeof Switch;
      Callout: typeof Callout;
    };
  }
}
