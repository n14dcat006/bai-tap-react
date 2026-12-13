import React from "react";

export default function Banner() {
  return (
    <section className="mb-6 rounded-lg bg-gray-200 p-10">
      <h1 className="mb-4 text-5xl font-light text-gray-900">
        A Warm Welcome!
      </h1>
      <p className="mb-6 text-lg text-gray-600">
        Lorem ipsum dolor sit amet, consectetur adipisicing elit. Ipsa, ipsam,
        eligendi, in quo sunt possimus non incidunt odit vero aliquid similique
        quaerat nam nobis illo aspernatur vitae fugiat numquam repellat.
      </p>
      <button
        type="button"
        className="rounded-lg bg-blue-600 px-5 py-2.5 text-white hover:bg-blue-700 focus:ring-4 focus:ring-blue-300"
      >
        Call to action!
      </button>
    </section>
  );
}
