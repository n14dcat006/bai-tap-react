import React from "react";
import Header from "./Header";
import Body from "./Body";
import Footer from "./Footer";

export default function BaiTapThucHanhLayout() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <Body />
      <Footer />
    </div>
  );
}
