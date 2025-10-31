import { useState, useEffect } from "react";
//helpers
import { findeData } from "../helper/functions";
//styles
import styles from "./ContactApp.module.css";
//components
import Form from "./Form";
import ContactsList from "./ContactsList";
import EditContact from "./EditContact";
import Toast from "./Toast";

const ContactApp = () => {
  const randomId = () => {
    return Math.round(Math.random() * Math.pow(10, 15));
  };

  const [data, setData] = useState(() => {
    const save = localStorage.getItem("newData");
    const initialValue = JSON.parse(save);
    return initialValue || [];
  });

  const [contact, setContact] = useState({});
  const [show, setShow] = useState(false);
  const [modal, setModal] = useState(false);
  const [remove, setRemove] = useState(false);

  const [toast, setToast] = useState({
    check: false,
    succssess: false,
    text: "",
  });

  const [form, setForm] = useState({
    name: "",
    email: "",
    jobe: "",
    phone: "",
    id: randomId(),
    remove: false,
  });

  const findeContact = findeData(data);

  useEffect(() => {
    localStorage.setItem("newData", JSON.stringify(data));
  }, [data]);

  const formHandler = () => {
    setShow(!show);
    setModal(false);
    setForm({
      name: "",
      email: "",
      jobe: "",
      phone: "",
      id: randomId(),
      remove: false,
    });
  };

  const deleteHandler = () => {
    setTimeout(() => setToast((toast) => ({ ...toast, check: false })), 2000);

    if (findeContact) {
      const newData = data.filter((items) => !items.remove);
      setToast({ check: true, succssess: false, text: "مخاطب حذف شد!" });
      setData(newData);
      setRemove(!remove);
    } else {
      setRemove(!remove);
    }
  };

  return (
    <div>
      <div className={styles.buttons}>
        <button onClick={formHandler}>{!show ? "افزودن" : "انصراف"}</button>
        <button onClick={deleteHandler}>
          {findeContact ? "حذف" : !remove ? "انتخاب" : "انصراف"}
        </button>
      </div>
      <Toast toast={toast} />
      {show && !modal && (
        <Form
          setShow={setShow}
          setData={setData}
          form={form}
          setForm={setForm}
          randomId={randomId}
          setToast={setToast}
        />
      )}

      {!show && (
        <ContactsList
          data={data}
          setData={setData}
          setShow={setShow}
          setContact={setContact}
          modal={modal}
          setModal={setModal}
          remove={remove}
          setToast={setToast}
        />
      )}

      {show && modal && (
        <EditContact
          setShow={setShow}
          setModal={setModal}
          data={data}
          form={form}
          setForm={setForm}
          contact={contact}
          setContact={setContact}
          setData={setData}
          setToast={setToast}
        />
      )}
    </div>
  );
};

export default ContactApp;
