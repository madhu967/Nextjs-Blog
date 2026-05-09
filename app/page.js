"use client";

import Footer from "../Components/Footer";
import Header from "../Components/Header";
import BlogList from "../Components/BlogList";
import { ToastContainer } from "react-toastify";

export default function Home() {
  return (
    <>
      <ToastContainer theme="dark"></ToastContainer>
      <Header></Header>
      <BlogList></BlogList>
      <Footer></Footer>
    </>
  );
}
