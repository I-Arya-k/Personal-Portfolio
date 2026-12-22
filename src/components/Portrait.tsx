"use client";

export default function Portrait() {
  return (
    <figure className="slice">
      <span aria-hidden="true">AK</span>
      <img src="/photo.jpg" alt="Arya Khanal" onError={(e) => (e.currentTarget.hidden = true)}
        ref={(el) => { if (el?.complete && !el.naturalWidth) el.hidden = true; }} />
    </figure>
  );
}
