import { motion } from "framer-motion";
import { Palette, MessageSquare, CreditCard, CheckCircle } from "lucide-react";
import { Link } from "react-router-dom";

const steps = [
  { icon: MessageSquare, title: "Share Your Vision", desc: "Describe your ideal artwork" },
  { icon: Palette, title: "Artist Match", desc: "We connect you with the perfect artist" },
  { icon: CreditCard, title: "Secure Deposit", desc: "Pay 50% upfront, balance on completion" },
  { icon: CheckCircle, title: "Receive Art", desc: "Approve milestones and get your piece" },
];

const CommissionCTA = () => {
  return (
    <section id="commissions" className="relative overflow-hidden bg-background py-24">
      <div className="absolute top-0 left-1/2 h-px w-1/2 bg-gradient-to-r from-primary/50 to-transparent" />
      <div className="container mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mx-auto max-w-3xl text-center">
          <p className="mb-3 font-body text-sm font-medium tracking-[0.3em] uppercase text-primary">Custom Artwork</p>
          <h2 className="mb-6 font-display text-4xl font-light text-foreground md:text-6xl">Commission a <span className="italic text-primary">Masterpiece</span></h2>
          <p className="mb-16 font-body text-lg text-muted-foreground">Work directly with Zambian artists to bring your vision to life. Milestone payments keep you in control every step of the way.</p>
        </motion.div>

        <div className="mx-auto grid max-w-4xl gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, i) => (
            <motion.div key={step.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="text-center">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full border border-primary/30 bg-primary/10">
                <step.icon className="h-6 w-6 text-primary" />
              </div>
              <p className="mb-1 font-body text-xs font-bold tracking-widest uppercase text-primary">Step {i + 1}</p>
              <h4 className="mb-2 font-display text-lg font-medium text-foreground">{step.title}</h4>
              <p className="font-body text-sm text-muted-foreground">{step.desc}</p>
            </motion.div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <Link to="/commissions" className="inline-block bg-primary px-10 py-4 font-body text-sm font-semibold tracking-widest uppercase text-primary-foreground transition-all hover:bg-gold-light">
            Start a Commission
          </Link>
        </div>
      </div>
    </section>
  );
};

export default CommissionCTA;
