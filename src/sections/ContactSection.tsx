import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { ArrowUpRight, CheckCircle2, Copy, Mail, MapPin, Phone, Send } from "lucide-react";
import { toast } from "sonner";
import { portfolio } from "../data/portfolio";
import { Reveal } from "../components/Reveal";
import { SectionHeading } from "../components/SectionHeading";

const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter at least 2 characters."),
  email: z.string().trim().email("Enter a valid email address."),
  subject: z.string().trim().min(3, "Add a short subject."),
  message: z.string().trim().min(10, "Please add a little more detail (at least 10 characters)."),
});
type ContactValues = z.infer<typeof contactSchema>;

export function ContactSection() {
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<ContactValues>({
    resolver: zodResolver(contactSchema), mode: "onBlur", defaultValues: { name: "", email: "", subject: "", message: "" },
  });
  const onSubmit = async (values: ContactValues) => {
    await Promise.resolve(values.subject);
    toast.success("Demo form completed", { description: "No message was sent. Connect an email service or backend before using this form for real inquiries." });
    reset();
  };
  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(portfolio.email);
      toast.success("Demo email copied", { description: "Replace this address before publishing." });
    } catch {
      toast.error("Could not copy the demo email", { description: "You can still select it from the contact details." });
    }
  };

  return <section className="section section--contact" id="contact" aria-labelledby="contact-title">
    <div className="container">
      <Reveal><SectionHeading eyebrow="Let’s make data more useful" title="Have a question worth exploring?" description="This sample contact area shows the intended experience. Update the demo identity and connect a delivery service before collecting real inquiries." /></Reveal>
      <div className="contact-layout">
        <Reveal className="contact-aside" variant="fade-right"><div className="contact-card-head"><span className="contact-pulse"><span /></span><span>AVAILABLE FOR DEMO COLLABORATION</span></div><h3>Good work begins with a clear conversation.</h3><p>Dashboards, analysis, data models, or the first question to ask—we can start there.</p>
          <div className="contact-details">
            <a className="contact-detail" href={`mailto:${portfolio.email}`}><span className="contact-detail-icon"><Mail size={17} /></span><span><small>EMAIL · DEMO</small><b>{portfolio.email}</b></span><ArrowUpRight size={14} /></a>
            <a className="contact-detail" href={`tel:${portfolio.phone.replace(/\s/g, "")}`}><span className="contact-detail-icon"><Phone size={17} /></span><span><small>PHONE · DEMO</small><b>{portfolio.phone}</b></span><ArrowUpRight size={14} /></a>
            <div className="contact-detail"><span className="contact-detail-icon"><MapPin size={17} /></span><span><small>LOCATION · DEMO</small><b>{portfolio.location}</b></span></div>
          </div>
          <button type="button" className="copy-email" onClick={copyEmail}><Copy size={14} /> Copy demo email</button>
          <div className="contact-social-links">{portfolio.socials.map((social) => <a key={social.name} href={social.url} target="_blank" rel="noreferrer">{social.name} <ArrowUpRight size={13} /></a>)}</div>
        </Reveal>
        <Reveal className="contact-form-wrap" delay={0.08} variant="fade-left"><div className="form-topline"><span>Send a note</span><span><i /> Demo-only</span></div>
          <div className="demo-form-warning"><CheckCircle2 size={16} /><p><b>Nothing is sent.</b> This form only simulates a success message locally until an email service is configured.</p></div>
          <form onSubmit={handleSubmit(onSubmit)} noValidate>
            <div className="form-row"><div className="form-field"><label htmlFor="contact-name">Your name</label><input id="contact-name" autoComplete="name" placeholder="e.g. Taylor Morgan" aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? "contact-name-error" : undefined} {...register("name")} />{errors.name && <span id="contact-name-error" className="field-error">{errors.name.message}</span>}</div><div className="form-field"><label htmlFor="contact-email">Email address</label><input id="contact-email" type="email" autoComplete="email" placeholder="you@example.com" aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? "contact-email-error" : undefined} {...register("email")} />{errors.email && <span id="contact-email-error" className="field-error">{errors.email.message}</span>}</div></div>
            <div className="form-field"><label htmlFor="contact-subject">Subject</label><input id="contact-subject" placeholder="A question about analytics" aria-invalid={Boolean(errors.subject)} aria-describedby={errors.subject ? "contact-subject-error" : undefined} {...register("subject")} />{errors.subject && <span id="contact-subject-error" className="field-error">{errors.subject.message}</span>}</div>
            <div className="form-field"><label htmlFor="contact-message">How can I help?</label><textarea id="contact-message" rows={4} placeholder="Share a little context about the question or project…" aria-invalid={Boolean(errors.message)} aria-describedby={errors.message ? "contact-message-error" : undefined} {...register("message")} />{errors.message && <span id="contact-message-error" className="field-error">{errors.message.message}</span>}</div>
            <button type="submit" className="button button--primary form-submit" disabled={isSubmitting}>{isSubmitting ? "Working…" : "Submit demo form"}<Send size={15} /></button>
          </form>
        </Reveal>
      </div>
    </div>
  </section>;
}
