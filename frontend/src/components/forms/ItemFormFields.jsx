const categories = [
  ["id", "ID"],
  ["phone", "Phone"],
  ["document", "Document"],
  ["wallet", "Wallet"],
  ["other", "Other"],
];

export default function ItemFormFields({ type, values, onChange, onSubmit, submitting }) {
  return (
    <form className="post-form" onSubmit={onSubmit}>
      <div className="form-grid">
        <label>Category
          <select name="category" onChange={onChange} required value={values.category}>
            {categories.map(([value, label]) => <option key={value} value={value}>{label}</option>)}
          </select>
        </label>
        <label>When did it happen?
          <input max={new Date().toISOString().slice(0, 10)} name="event_date" onChange={onChange} required type="date" value={values.event_date} />
        </label>
        <label className="span-two">Short title
          <input maxLength={150} name="title" onChange={onChange} placeholder="e.g. Kebele ID (Name: A**** B****)" required value={values.title} />
          <small>Privacy tip: mask names and never include full ID or phone numbers.</small>
        </label>
        <label className="span-two">Area
          <input maxLength={150} name="area" onChange={onChange} placeholder="e.g. Megenagna, Addis Ababa" required value={values.area} />
        </label>
        <label className="span-two">What should people know?
          <textarea maxLength={1000} minLength={5} name="description" onChange={onChange} placeholder="Share safe details that help identify the item." required rows={4} value={values.description} />
        </label>
        <label className="span-two">Private contact information
          <input name="contact_info" onChange={onChange} placeholder="Email, phone, or another way to reach you" required value={values.contact_info} />
          <small>Your contact is not shown on the public listing.</small>
        </label>
        {type === "found" && (
          <>
            <label className="span-two">A question only the owner can answer
              <input maxLength={255} name="secret_question" onChange={onChange} placeholder="e.g. What color is the photo background?" required value={values.secret_question} />
            </label>
            <label className="span-two">Your answer (kept private)
              <input name="secret_answer" onChange={onChange} required value={values.secret_answer} />
            </label>
          </>
        )}
      </div>
      <button className="button button-dark button-wide" disabled={submitting} type="submit">
        {submitting ? "Publishing…" : type === "lost" ? "Post lost item" : "Post found item"}
      </button>
    </form>
  );
}
