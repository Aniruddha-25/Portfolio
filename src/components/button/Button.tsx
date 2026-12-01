import type { IconType } from "react-icons";
import "./Button.css";

type ButtonProps = {
  text: string;
  /** Renders an <a> when provided, otherwise a <button>. */
  href?: string;
  icon?: IconType;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  /** Suggested filename; makes an href link download instead of navigate. */
  download?: string;
};

function Button({
  text,
  href,
  icon: Icon,
  onClick,
  type = "button",
  disabled,
  download,
}: ButtonProps) {
  const content = (
    <>
      {Icon && <Icon className="icon" aria-hidden="true" />}
      <span>{text}</span>
    </>
  );

  if (href) {
    const external = /^https?:\/\//.test(href);

    return (
      <a
        className="btn"
        // An <a> without an href is not focusable or clickable, which is what we want when disabled.
        href={disabled ? undefined : href}
        aria-disabled={disabled || undefined}
        download={download}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener" : undefined}
        onClick={onClick}
      >
        {content}
      </a>
    );
  }

  return (
    <button className="btn" type={type} onClick={onClick} disabled={disabled}>
      {content}
    </button>
  );
}

export default Button;
