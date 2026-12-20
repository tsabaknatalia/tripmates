import { Link, type LinkProps } from "react-router";

import { buttonClassName, type ButtonLookProps } from "./buttonStyles";

type ButtonLinkProps = LinkProps & ButtonLookProps;

export function ButtonLink({ variant, size, isFullWidth, className, ...rest }: ButtonLinkProps) {
  return <Link {...rest} className={buttonClassName({ variant, size, isFullWidth }, typeof className === "string" ? className : undefined)} />;
}
