export default function UserAvatar() {
  return (
    <button className="user-avatar" type="button" aria-label="用户头像">
      <span className="user-avatar__face">
        <i className="user-avatar__eye user-avatar__eye--left" />
        <i className="user-avatar__eye user-avatar__eye--right" />
        <i className="user-avatar__smile" />
      </span>
    </button>
  );
}
