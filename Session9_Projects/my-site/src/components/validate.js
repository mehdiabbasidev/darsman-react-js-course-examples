export const validate = (data) => {
    const errors = {};

    if (!data.name) {
        errors.name = "فیلد نام نباید خالی باشد"
    } else if (data.name.length < 4) {
        errors.name = "فیلد نام حداقل 4 کارکتری باشد"
    } else {
        delete errors.name;
    }


    if (!data.email) {
        errors.email = "فیلد ایمیل نباید خالی باشد"
    } else if (!data.email.match(/[^\s@]+@[^\s@]+\.[^\s@]+/gi)) {
        errors.email = "قالب ایمیل نامعتبر است"
    } else {
        delete errors.email;
    }

    if (!data.password) {
        errors.password = "فیلد رمز عبور نباید خالی باشد"
    } else if (data.password.length < 4) {
        errors.password = "فیلد رمز عبور حداقل 4 کارکتری باشد"
    } else {
        delete errors.password;
    }

    if (data.password !== data.confirmPassword) {
        errors.confirmPassword = "رمز عبور و تکرار آن مغایرت دارند"
    } else {
        delete errors.confirmPassword;
    }


    if (!data.accept) {
        errors.accept = "شرایط و قوانین را بپذیر"
    } else {
        delete errors.accept;
    }

    return errors;
}