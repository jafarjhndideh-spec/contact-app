import { useEffect, useState } from "react";
import styles from "./ContactsList.module.css";
import Contact from "./Contact";
import { findName } from "../helper/functions";

const ContactsList = ({
  data,
  setShow,
  setContact,
  setData,
  modal,
  setModal,
  remove,
  setToast,
}) => {
  const [checkId, setCheckId] = useState(0);
  const [search, setSearch] = useState("");
  const [newData, setNewData] = useState([]);
  const contactName = findName(data, checkId);

  useEffect(() => {
    const filterData = data.filter(
      (item) => item.name.includes(search) || item.email.includes(search)
    );
    if (search) {
      setNewData(filterData);
    } else {
      setNewData(data);
    }
  }, [search, data]);

  const deleteHandler = () => {
    setTimeout(() => setToast((toast) => ({ ...toast, check: false })), 2000);
    const filterData = data.filter((item) => item.id !== checkId);
    setData(filterData);
    setModal(false);
    setToast({ check: true, succssess: false, text: "مخاطب حذف شد!" });
  };

  const showHandler = () => {
    setShow(true);
    setModal(true);
  };

  const modalHandler = (e) => {
    if (e.target.tagName !== "BUTTON") setModal(false);
  };

  return (
    <div className={styles.container}>
      <input
        type="text"
        value={search}
        placeholder="جستوجو..."
        onChange={(e) => setSearch(e.target.value)}
      />
      <div className={styles.parent}>
        {!data.length && <h3>هیچ مخاطبی وجود ندارد!</h3>}
        {newData.map((items) => (
          <Contact
            key={items.id}
            contact={items}
            remove={remove}
            setContact={setContact}
            data={data}
            setData={setData}
            setModal={setModal}
            setCheckId={setCheckId}
          />
        ))}
      </div>

      {modal && (
        <div className={styles.prModal} onClick={modalHandler}>
          <div className={styles.modal}>
            <span onClick={() => setModal(false)}>X</span>
            <p>{contactName} ویرایش شود؟</p>
            <div>
              <button onClick={showHandler}>ویرایش</button>
              <button onClick={deleteHandler}>حذف</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ContactsList;
