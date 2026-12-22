// Link eksternal dibuka di tab baru.
export default function Link({ href, children, ...rest }) {
  const external = href && href !== '#' && !href.startsWith('/');
  return (
    <a href={href} {...(external ? { target: '_blank', rel: 'noopener' } : {})} {...rest}>
      {children}
    </a>
  );
}
