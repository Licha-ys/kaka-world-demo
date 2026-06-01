export default function SecondaryButton({ children, icon: Icon, ...props }) {
  return (
    <button className="button button-secondary" type="button" {...props}>
      {Icon && <Icon size={18} />}
      <span>{children}</span>
    </button>
  );
}
