import { type ButtonHTMLAttributes, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { IconGlyph } from "./IconGlyph";

type SoftButtonBaseProps = {
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  icon?: boolean;
  className?: string;
};

type SoftButtonLinkProps = SoftButtonBaseProps & {
  to: string;
};

type SoftButtonButtonProps = SoftButtonBaseProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    to?: never;
  };

type SoftButtonProps = SoftButtonLinkProps | SoftButtonButtonProps;

export function SoftButton(props: SoftButtonProps) {
  const variant = props.variant ?? "secondary";
  const className = `surface-button surface-button--${variant} ${
    props.className ?? ""
  }`.trim();

  const content = (
    <>
      <span>{props.children}</span>
      {props.icon ? <IconGlyph className="button-icon" name="arrow" /> : null}
    </>
  );

  if (props.to !== undefined) {
    return (
      <Link className={className} to={props.to}>
        {content}
      </Link>
    );
  }

  const { children, variant: _variant, icon, className: _className, ...rest } =
    props;

  return (
    <button className={className} type="button" {...rest}>
      {content}
    </button>
  );
}
