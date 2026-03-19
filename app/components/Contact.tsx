"use client";

export default function Contact() {
  return (
    <section id="contact" className="px-10 py-32">
      <h2 className="text-2xl mb-12 tracking-wide">Contact</h2>

      <form
        onSubmit={async (e) => {
        e.preventDefault();

        const form = e.currentTarget; 
        const formData = new FormData(form);

        const res = await fetch("/api/contact", {
            method: "POST",
            body: JSON.stringify({
            name: formData.get("name"),
            email: formData.get("email"),
            message: formData.get("message"),
            }),
        });

        if (res.ok) {
            alert("Message sent!");
            form.reset(); 
        } else {
            alert("Something went wrong.");
        }
        }}
                className="max-w-xl space-y-6"
        >
        <input
            name="name"
            type="text"
            placeholder="Name"
            className="w-full border-b border-neutral-300 py-2 bg-transparent outline-none"
        />

        <input
            name="email"
            type="email"
            placeholder="Email"
            className="w-full border-b border-neutral-300 py-2 bg-transparent outline-none"
        />

        <textarea
            name="message"
            placeholder="Message"
            className="w-full border-b border-neutral-300 py-2 bg-transparent outline-none"
        />

        <button className="mt-4 text-sm tracking-widest">
            SEND
        </button>
        </form>
    </section> 
  );
}