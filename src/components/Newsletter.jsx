import { useState } from "react";

function Newsletter() {
  const [email, setEmail] = useState("");

  const handleSubscribe = () => {
    if (!email) {
      alert("Please enter email");
      return;
    }

    // 💡 Fake subscribe (later connect to backend)
    alert(`Subscribed successfully: ${email}`);

    // clear input
    setEmail("");
  };

  return (
    <section className="bg-gray-100 py-10 text-center">
      <h2 className="text-xl font-bold">Subscribe to our Newsletter</h2>

      <div className="mt-4 flex justify-center">
        <input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="px-4 py-2 border rounded-l-lg outline-none"
        />

        <button
          onClick={handleSubscribe}
          className="bg-green-600 text-white px-4 rounded-r-lg"
        >
          Subscribe
        </button>
      </div>
    </section>
  );
}

export default Newsletter;