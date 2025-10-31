//helper
import { formValidation } from "../helper/formValidate";

//style
import styles from "./Form.module.css";

const Form = ({ setShow, setData, form, setForm, setToast }) => {
  const { name, email, jobe, phone } = form;

  const changeHandler = (e) => {
    const nameKey = e.target.name;
    setForm((form) => ({ ...form, [nameKey]: e.target.value }));
  };

  const submitHandler = (e) => {
    e.preventDefault();

    setTimeout(() => setToast((toast) => ({ ...toast, check: false })), 2000);

    if (!Object.values(formValidation(form)).length) {
      setData((data) => [...data, form]);
      setToast({ check: true, success: true, text: "مخاطب افزوده شد." });

      setShow(false);
    } else {
      setToast({ check: true, success: false, text: "اطلاعات نامعتبر است!" });
    }
  };

  return (
    <form onSubmit={submitHandler} className={styles.form}>
      <div className={styles.row}>
        <div className={styles.label}>
          <label>نام و نام‌خانوادگی :</label>
          {formValidation(form).name && (
            <span>{formValidation(form).name}</span>
          )}
        </div>
        <input type="text" name="name" value={name} onChange={changeHandler} />
      </div>
      <div className={styles.row}>
        <div className={styles.label}>
          <label>ایمیل :</label>
          {formValidation(form).email && (
            <span>{formValidation(form).email}</span>
          )}
        </div>
        <input
          type="text"
          name="email"
          value={email}
          onChange={changeHandler}
        />
      </div>
      <div className={styles.row}>
        <div className={styles.label}>
          <label>شغل :</label>
          {formValidation(form).jobe && (
            <span>{formValidation(form).jobe}</span>
          )}
        </div>
        <input type="text" name="jobe" value={jobe} onChange={changeHandler} />
      </div>
      <div className={styles.row}>
        <div className={styles.label}>
          <label>تلفن همراه :</label>
          {formValidation(form).phone && (
            <span>{formValidation(form).phone}</span>
          )}
        </div>
        <input
          type="text"
          name="phone"
          value={phone}
          onChange={changeHandler}
        />
      </div>
      <button type="submit">افزودن</button>
    </form>
  );
};

export default Form;
