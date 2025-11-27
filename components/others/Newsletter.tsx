"use client";
import React, { useRef, useState } from "react";
import Icon from "../icons/Icon";
import { useMutation } from "@tanstack/react-query";
import { sendMail } from "../../actions/mail.action";
import toast from "react-hot-toast";
import Loader from "./Loader";

export default function Newsletter() {
  const inputRef = useRef<HTMLInputElement>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // send mail mutation
  const sendMailMutation = useMutation({
    mutationFn: (email: string) => sendMail(email),
    onSuccess: () => {
      setIsSubmitting(false);
      toast.success("Subscribed successfully");
    },
    onError: () => {
      setIsSubmitting(false);
      toast.error("Failed to subscribe");
    },
  });

  // handle form submit
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    const email = inputRef.current?.value;
    if (!email) {
      toast.error("Please enter your email");
      return;
    }
    sendMailMutation.mutate(email);
  };

  return (
    <div className="newslatter">
      <form onSubmit={handleSubmit}>
        <input type="text" placeholder="Enter Your Email" ref={inputRef} />
        <button type="submit" disabled={isSubmitting}>
          {isSubmitting ? <Loader /> : <Icon name="send" />}
        </button>
      </form>
    </div>
  );
}
