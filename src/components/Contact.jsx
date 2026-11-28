import { useState } from "react";
import { site } from "../data.js";
import { PhoneIcon, WhatsappIcon, TelegramIcon, InstagramIcon } from "./Icons.jsx";

const empty = { name: "", lastname: "", mobile: "", email: "", time: "", message: "" };

const toEnglishDigits = (s) =>
  s.replace(/[۰-۹]/g, (d) => "۰۱۲۳۴۵۶۷۸۹".indexOf(d)).replace(/[٠-٩]/g, (d) => "٠١٢٣٤٥٦٧٨٩".indexOf(d));

const timeLabels = { morning: "صبح", afternoon: "بعدازظهر", evening: "عصر" };

const buildMessage = (v) =>
  [
    `سلام، من ${v.name.trim()} ${v.lastname.trim()} هستم و می‌خوام وقت مشاوره رزرو کنم.`,
    `شماره تماس: ${v.mobile}`,
    v.email && `ایمیل: ${v.email}`,
    v.time && `زمان مناسب تماس: ${timeLabels[v.time]}`,
    v.message.trim() && `توضیح: ${v.message.trim()}`,
  ]
    .filter(Boolean)
    .join("\n");

function validate(v) {
  const e = {};
  if (!v.name.trim()) e.name = "نام را وارد کنید";
  if (!v.lastname.trim()) e.lastname = "نام خانوادگی را وارد کنید";
  if (!/^09\d{9}$/.test(v.mobile)) e.mobile = "شماره موبایل باید ۱۱ رقم و با ۰۹ شروع بشه";
  if (v.email && !/^\S+@\S+\.\S+$/.test(v.email)) e.email = "ایمیل معتبر نیست";
  return e;
}

export default function Contact() {
  const [values, setValues] = useState(empty);
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  const onChange = (e) => {
    let { name, value } = e.target;
    if (name === "mobile") value = toEnglishDigits(value).replace(/\D/g, "").slice(0, 11);
    setValues((v) => ({ ...v, [name]: value }));
  };

  const onSubmit = (e) => {
    e.preventDefault();
    const via = e.nativeEvent.submitter?.value;
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length) return;

    const { whatsapp, telegram } = site.contact;
    const text = buildMessage(values);

    if (via === "telegram" && telegram) {
      window.open(`https://t.me/${telegram}`, "_blank", "noopener");
      navigator.clipboard?.writeText(text).catch(() => {});
      setSent("telegram");
    } else if (whatsapp) {
      window.open(`https://wa.me/${whatsapp}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
      setSent("whatsapp");
    } else {
      return;
    }
    setValues(empty);
  };

  const field = (name, label, props = {}) => (
    <div className="field">
      <label htmlFor={name}>{label}</label>
      <input id={name} name={name} value={values[name]} onChange={onChange} {...props} />
      {errors[name] && <small className="error">{errors[name]}</small>}
    </div>
  );

  const { phone, whatsapp, telegram, instagram } = site.contact;

  return (
    <section id="contact">
      <h2 className="section-title">تماس با من</h2>

      <div className="quick-links">
        {phone && <a className="chip" href={`tel:${phone}`}><PhoneIcon /> تماس</a>}
        {whatsapp && <a className="chip" href={`https://wa.me/${whatsapp}`} target="_blank" rel="noreferrer"><WhatsappIcon /> واتساپ</a>}
        {telegram && <a className="chip" href={`https://t.me/${telegram}`} target="_blank" rel="noreferrer"><TelegramIcon /> تلگرام</a>}
        {instagram && <a className="chip" href={`https://instagram.com/${instagram}`} target="_blank" rel="noreferrer"><InstagramIcon /> اینستاگرام</a>}
      </div>

      {sent ? (
        <div className="success" role="status">
          <h3>پیامتون آماده شد ✅</h3>
          {sent === "telegram" ? (
            <p>پیامتون کپی شد و تلگرام باز شد. توی چت، پیام رو paste (بچسبونید) و ارسال رو بزنید تا درخواستتون به دست ما برسه.</p>
          ) : (
            <p>واتساپ باز شد. حتماً دکمه ارسال پیام رو بزنید تا درخواستتون به دست ما برسه.</p>
          )}
          <button className="btn" onClick={() => setSent(false)}>درخواست جدید</button>
        </div>
      ) : (
        <form className="contact-form" onSubmit={onSubmit} noValidate>
          {field("name", "نام", { type: "text", placeholder: "نام", autoComplete: "given-name" })}
          {field("lastname", "نام خانوادگی", { type: "text", placeholder: "نام خانوادگی", autoComplete: "family-name" })}
          {field("mobile", "شماره تماس", { type: "tel", placeholder: "09123456789", inputMode: "numeric", dir: "ltr", autoComplete: "tel" })}
          {field("email", "ایمیل (اختیاری)", { type: "email", placeholder: "example@gmail.com", dir: "ltr" })}

          <div className="field">
            <label htmlFor="time">زمان مناسب تماس</label>
            <select id="time" name="time" value={values.time} onChange={onChange}>
              <option value="">فرقی نمی‌کنه</option>
              <option value="morning">صبح</option>
              <option value="afternoon">بعدازظهر</option>
              <option value="evening">عصر</option>
            </select>
          </div>

          <div className="field">
            <label htmlFor="message">توضیح کوتاه (اختیاری)</label>
            <textarea id="message" name="message" rows="3" value={values.message} onChange={onChange} placeholder="اگه دوست دارید کوتاه بنویسید با چه موضوعی مراجعه می‌کنید" />
          </div>

          <div className="submit-row">
            {whatsapp && <button type="submit" value="whatsapp" className="btn btn-accent">ارسال با واتساپ</button>}
            {telegram && <button type="submit" value="telegram" className="btn btn-accent">ارسال با تلگرام</button>}
          </div>
          {!whatsapp && !telegram && <small className="error">ارسال فرم فعلاً ممکن نیست. لطفاً از دکمه‌های بالا برای تماس استفاده کنید.</small>}
          <small className="privacy">🔒 اطلاعات شما محرمانه می‌مونه.</small>
        </form>
      )}
    </section>
  );
}
