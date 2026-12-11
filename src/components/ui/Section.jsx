const Section = ({ id, className = '', frosted, children, ...props }) => (
  <div
    id={id}
    data-header-theme={frosted ? 'dark' : 'light'}
    className={`flow relative text-[var(--text-primary)] ${frosted ? 'bg-navy-950' : 'z-10 overflow-clip rounded-[28px] bg-[var(--section-bg)] sm:rounded-[42px]'} ${className}`}
    {...props}
  >
    {children}
  </div>
);

export default Section;
