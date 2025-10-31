import styles from "./Contact.module.css";

const Contact = ({
  contact,
  remove,
  setContact,
  setModal,
  setData,
  data,
  setCheckId,
}) => {
  const { name, email, id } = contact;

  const editHandler = () => {
    const findItem = data.find((item) => item.id === id);
    setModal(true);
    setContact(findItem);
    setCheckId(id);
  };

  const selectHandler = () => {
    const findItem = data.find((item) => item.id === id);
    findItem.remove = !findItem.remove;
    const selectContact = [...data];
    setData(selectContact);
  };

  return (
    <div className={styles.contacts}>
      <h3>{name}</h3>
      <p>{email}</p>
      {!remove && <span onClick={editHandler}>...</span>}

      {remove && (
        <span
          onClick={selectHandler}
          className={contact.remove ? styles.remove : styles.select}
        ></span>
      )}
    </div>
  );
};

export default Contact;
