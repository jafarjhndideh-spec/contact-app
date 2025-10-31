import styles from "./Toast.module.css";

const Toast = ({ toast }) => {
  return (
    <div className={styles.container}>
      <div
        className={
          toast.check && toast.success
            ? styles.toast
            : toast.check && !toast.success
            ? styles.error
            : styles.hide
        }
      >
        <p>{toast.text}</p>
      </div>
    </div>
  );
};

export default Toast;
