import { Link } from "react-router-dom";
import Icon from "./Icon";

/**
 * One button for internal routes, external links and actions.
 * variant: gold | ghost | deep. size: md | sm.
 */
export default function Button({ to, href, variant = "gold", size = "md", icon, children, className = "", ...rest }) {
  const cls = ["btn", `btn--${variant}`, size === "sm" && "btn--sm", className].filter(Boolean).join(" ");
  const content = (
    <>
      {icon && <Icon name={icon} />}
      {children}
    </>
  );

  if (to) return <Link className={cls} to={to} {...rest}>{content}</Link>;
  if (href) {
    const external = /^https?:/.test(href);
    return (
      <a className={cls} href={href} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})} {...rest}>
        {content}
      </a>
    );
  }
  return <button type="button" className={cls} {...rest}>{content}</button>;
}
