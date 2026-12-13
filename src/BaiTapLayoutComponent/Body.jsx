import React from "react";
import Banner from "./Banner";
import Item from "./Item";

export default function Body() {
  return (
    <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-6">
      <Banner />
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <Item />
        <Item />
        <Item />
        <Item />
      </div>
    </main>
  );
}
