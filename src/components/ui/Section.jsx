const Section = ({ id, className = '', frosted, children, ...props }) => (
  <div
    id={id}
    data-header-theme={frosted ? 'dark' : 'light'}
    className={`flow relative text-[var(--text-primary)] ${frosted ? 'bg-navy-950' : 'bg-[var(--section-bg)]'} ${className}`}
    {...props}
  >
    {children}
  </div>
);

export default Section;
