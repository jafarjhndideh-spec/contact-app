//helper
import { formValidation } from "../helper/formValidate";
//style
import styles from "./EditContact.module.css";

const EditContact = ({
  setShow,
  setModal,
  data,
  setData,
  contact,
  setContact,
  setToast,
}) => {
  const { name, email, jobe, phone, id } = contact;

  const changeHandler = (e) => {
    const nameKey = e.target.name;
    setContact((form) => ({ ...form, [nameKey]: e.target.value }));
  };

  const submitHandler = (e) => {
    e.preventDefault();

    setTimeout(() => setToast((toast) => ({ ...toast, check: false })), 2000);

    if (!Object.values(formValidation(contact)).length) {
      const findIndex = data.findIndex((item) => item.id === id);
      const newData = [...data];
      newData.splice(findIndex, 1, contact);
      setData(newData);
      setShow(false);
      setModal(false);
      setToast({ check: true, success: true, text: "مخاطب ویرایش شد." });
    } else {
      setToast({ check: true, success: false, text: "اطلاعات نامعتبر است!" });
    }
  };

  return (
    <form onSubmit={submitHandler} className={styles.form}>
      <div className={styles.row}>
        <div className={styles.label}>
          <label>نام و نام‌خانوادگی :</label>
          {formValidation(contact).name && (
            <span>{formValidation(contact).name}</span>
          )}
        </div>
        <input type="text" name="name" value={name} onChange={changeHandler} />
      </div>
      <div className={styles.row}>
        <div className={styles.label}>
          <label>ایمیل :</label>
          {formValidation(contact).email && (
            <span>{formValidation(contact).email}</span>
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
          {formValidation(contact).jobe && (
            <span>{formValidation(contact).jobe}</span>
          )}
        </div>
        <input type="text" name="jobe" value={jobe} onChange={changeHandler} />
      </div>
      <div className={styles.row}>
        <div className={styles.label}>
          <label>تلفن همراه :</label>
          {formValidation(contact).phone && (
            <span>{formValidation(contact).phone}</span>
          )}
        </div>
        <input
          type="text"
          name="phone"
          value={phone}
          onChange={changeHandler}
        />
      </div>
      <button type="submit">ویرایش</button>
    </form>
  );
};

export default EditContact;
