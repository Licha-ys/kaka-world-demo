export default function PrimaryButton({ children, icon: Icon, ...props }) {
  return (
    <button className="button button-primary" type="button" {...props}>
      {Icon && <Icon size={20} />}
      <span>{children}</span>
    </button>
  );
}
