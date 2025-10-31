const formValidation = (form) => {
  const invalidForm = {};

  if (form.name.trim().length < 7) {
    invalidForm.name = "تعداد حروف وارد شده کافی نمی‌باشد";
    if (form.name.trim().length < 7 && form.name.trim().length === 0) {
      invalidForm.name = "";
    }
  } else {
    delete invalidForm.name;
  }

  if (!form.email.match(/[a-zA-Z0-9.-]+@[a-z-]+\.[a-z]{2,3}/)) {
    invalidForm.email = "ایمیل معتبر نیست";
    if (
      !form.email.match(/[a-zA-Z0-9.-]+@[a-z-]+\.[a-z]{2,3}/) &&
      form.email.length === 0
    ) {
      invalidForm.email = "";
    }
  } else {
    delete invalidForm.email;
  }

  return invalidForm;
};

export { formValidation };
