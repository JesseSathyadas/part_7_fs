const Notification = ({ notification }) => notification
  ? <div className={`notification ${notification.type}`} role="alert">{notification.message}</div>
  : null
export default Notification
