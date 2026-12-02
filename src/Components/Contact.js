import React, { useState } from "react";
import emailjs from "@emailjs/browser";
import { motion } from "framer-motion";
import { Github, Linkedin, Mail, MapPin, MessageCircle, Phone, Send } from "lucide-react";
import { profile } from "../data/siteData";

const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [status, setStatus] = useState(null);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (status) setStatus(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const name = formData.name.trim();
    const email = formData.email.trim();
    const message = formData.message.trim();

    if (!name || !email || !message) {
      setStatus({ type: "error", message: "Please fill in all fields." });
      return;
    }

    const serviceId = process.env.REACT_APP_EMAILJS_SERVICE_ID;
    const templateId = process.env.REACT_APP_EMAILJS_TEMPLATE_TO_YOU;
    const publicKey = process.env.REACT_APP_EMAILJS_PUBLIC_KEY;

    if (!serviceId || !templateId || !publicKey) {
      setStatus({
        type: "error",
        message: `The contact form isn't configured yet. Please email me directly at ${profile.email}.`,
      });
      return;
    }

    setStatus({ type: "sending", message: "Sending message..." });

    try {
      await emailjs.send(
        serviceId,
        templateId,
        {
          from_name: name,
          from_email: email,
          reply_to: email,
          message,
          to_email: profile.email,
        },
        publicKey
      );
    } catch (error) {
      console.error("Contact message failed to send:", error);
      setStatus({
        type: "error",
        message: `Couldn't send your message. Please try again or email me directly at ${profile.email}.`,
      });
      return;
    }

    setFormData({ name: "", email: "", message: "" });

    const autoReplyTemplateId = process.env.REACT_APP_EMAILJS_TEMPLATE_AUTO_REPLY;
    if (!autoReplyTemplateId) {
      setStatus({
        type: "success",
        message: "Message sent successfully. The confirmation email is not configured.",
      });
      return;
    }

    try {
      await emailjs.send(
        serviceId,
        autoReplyTemplateId,
        {
          to_name: name,
          to_email: email,
          reply_to: email,
          user_email: email,
          message,
          from_name: "Ibrahim Ajisafe",
        },
        publicKey
      );
      setStatus({ type: "success", message: "Message sent successfully!" });
    } catch (error) {
      console.error("Contact confirmation email failed to send:", error);
      setStatus({
        type: "success",
        message: "Your message was sent, but the confirmation email could not be sent.",
      });
    }
  };

  const contacts = [
    { icon: Mail, label: "Email", value: profile.email, href: `mailto:${profile.email}` },
    { icon: Phone, label: "Phone", value: profile.phone, href: profile.phoneHref },
    { icon: MessageCircle, label: "WhatsApp", value: "Message me directly", href: profile.whatsappLink },
    { icon: MapPin, label: "Location", value: profile.location },
  ];

  const field =
    "w-full rounded-xl border border-slate-300 bg-white/80 px-4 py-3.5 text-sm text-ink placeholder:text-slate-400 transition focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30 dark:border-white/15 dark:bg-white/5 dark:text-white dark:placeholder:text-slate-500";

  return (
    <div className="section-shell">
      <h2 className="section-title">Get in touch</h2>
      <p className="section-lead">
        Have a project, a role or an idea? Send a message and I'll get back to you.
      </p>

      <div className="mt-12 grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="space-y-3"
        >
          {contacts.map(({ icon: Icon, label, value, href }) => {
            const body = (
              <>
                <span className="grid h-11 w-11 flex-none place-items-center rounded-xl bg-primary/10 text-primary">
                  <Icon className="h-5 w-5" />
                </span>
                <span className="min-w-0">
                  <span className="block text-xs font-semibold text-slate-500 dark:text-slate-400">{label}</span>
                  <span className="block break-words text-sm font-semibold text-ink dark:text-white">{value}</span>
                </span>
              </>
            );
            return href ? (
              <a
                key={label}
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel="noopener noreferrer"
                className="surface flex items-center gap-4 p-4 transition hover:border-primary/50"
              >
                {body}
              </a>
            ) : (
              <div key={label} className="surface flex items-center gap-4 p-4">
                {body}
              </div>
            );
          })}

          <div className="flex gap-3 pt-2">
            {[
              { href: profile.socials.github, icon: Github, label: "GitHub" },
              { href: profile.socials.linkedin, icon: Linkedin, label: "LinkedIn" },
            ].map(({ href, icon: Icon, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="grid h-11 w-11 place-items-center rounded-full border border-slate-300 text-ink transition hover:border-primary hover:text-primary dark:border-white/15 dark:text-white"
              >
                <Icon className="h-5 w-5" />
              </a>
            ))}
          </div>
        </motion.div>

        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.08 }}
          className="surface space-y-4 p-6 sm:p-8"
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block">
              <span className="mb-1.5 block text-sm font-semibold text-ink dark:text-white">Name</span>
              <input type="text" name="name" autoComplete="name" required value={formData.name} onChange={handleChange} placeholder="Your name" className={field} />
            </label>
            <label className="block">
              <span className="mb-1.5 block text-sm font-semibold text-ink dark:text-white">Email</span>
              <input type="email" name="email" autoComplete="email" required value={formData.email} onChange={handleChange} placeholder="you@example.com" className={field} />
            </label>
          </div>
          <label className="block">
            <span className="mb-1.5 block text-sm font-semibold text-ink dark:text-white">Message</span>
            <textarea name="message" rows="6" required value={formData.message} onChange={handleChange} placeholder="Tell me about your project or role" className={`${field} resize-y`} />
          </label>

          {status && (
            <p
              role="status"
              className={`rounded-xl border px-4 py-3 text-sm font-medium ${
                status.type === "success"
                  ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
                  : status.type === "error"
                  ? "border-red-500/30 bg-red-500/10 text-red-700 dark:text-red-300"
                  : "border-slate-300 bg-slate-500/10 text-slate-600 dark:border-white/15 dark:text-slate-300"
              }`}
            >
              {status.message}
            </p>
          )}

          <button type="submit" disabled={status?.type === "sending"} className="btn-solid w-full disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto">
            {status?.type === "sending" ? "Sending…" : "Send message"}
            <Send className="h-4 w-4" />
          </button>
        </motion.form>
      </div>
    </div>
  );
};

export default ContactForm;
