'use client';

export default function CareerForm() {
  function onSubmit(event) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = formData.get('name');
    const email = formData.get('email');
    const qualification = formData.get('qualification');
    const message = formData.get('message');
    const subject = encodeURIComponent(`Career opportunity inquiry from ${name}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\nHighest educational qualification: ${qualification}\n\nShort message:\n${message}`,
    );

    window.location.href = `mailto:support@relsym.com?subject=${subject}&body=${body}`;
  }

  return (
    <form onSubmit={onSubmit}>
      <label>
        Name
        <input required type="text" name="name" autoComplete="name" placeholder="Name" maxLength={160} />
      </label>
      <label>
        Email
        <input required type="email" name="email" autoComplete="email" placeholder="Email" maxLength={160} />
      </label>
      <label>
        Highest educational qualification
        <input required type="text" name="qualification" placeholder="Highest educational qualification" maxLength={200} />
      </label>
      <label>
        Short message
        <textarea required name="message" rows={4} placeholder="Short message" maxLength={1500} />
      </label>
      <p className="career-form-note">Your email app will open with your details ready to send.</p>
      <button className="button" type="submit">Apply ↗</button>
    </form>
  );
}
