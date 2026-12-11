import type { ButtonHTMLAttributes, ComponentProps } from "react";
import { Button as AvButton } from "@av-digital/components";

type AvButtonProps = ComponentProps<typeof AvButton>;
type ButtonProps = AvButtonProps & ButtonHTMLAttributes<HTMLButtonElement>;

/**
 * Button da @av-digital/components.
 * A lib já repassa `type`, `disabled` etc. para o <button>, mas a tipagem dela
 * só aceita HTMLAttributes genéricos. Este wrapper libera esses tipos e adiciona
 * o estado visual de desabilitado — o visual continua sendo o da lib.
 */
export default function Button({ className = "", ...props }: ButtonProps) {
  return (
    <AvButton
      className={`disabled:opacity-40 disabled:cursor-not-allowed ${className}`}
      {...(props as AvButtonProps)}
    />
  );
}
