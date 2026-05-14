import { motion } from "framer-motion";
import { Calendar, Users, Clock, Video } from "lucide-react";

const classes = [
  {
    title: "Oil Painting Masterclass",
    instructor: "Mwila Chanda",
    type: "Live Online",
    icon: Video,
    duration: "8 weeks",
    students: 24,
    price: "ZMW 1,200",
    nextDate: "April 5, 2026",
  },
  {
    title: "Charcoal Portrait Workshop",
    instructor: "Thandiwe Banda",
    type: "In-Person • Lusaka",
    icon: Users,
    duration: "2 days",
    students: 12,
    price: "ZMW 650",
    nextDate: "March 28, 2026",
  },
  {
    title: "Digital Art Fundamentals",
    instructor: "Kasonde Mulenga",
    type: "Recorded Course",
    icon: Clock,
    duration: "12 lessons",
    students: 89,
    price: "ZMW 450",
    nextDate: "Start Anytime",
  },
];

const ClassesSection = () => {
  return (
    <section id="classes" className="bg-gallery-dark py-24">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <p className="mb-3 font-body text-sm font-medium tracking-[0.3em] uppercase text-primary">
            Learn & Create
          </p>
          <h2 className="font-display text-4xl font-light text-foreground md:text-6xl">
            Art <span className="italic text-primary">Classes</span>
          </h2>
          <p className="mt-4 font-body text-muted-foreground">
            Learn from Zambia's best artists — online or in person
          </p>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-3">
          {classes.map((cls, i) => (
            <motion.div
              key={cls.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group flex flex-col border border-border/50 bg-card p-8 transition-all hover:border-primary/30"
            >
              <div className="mb-6 flex h-12 w-12 items-center justify-center bg-primary/10">
                <cls.icon className="h-6 w-6 text-primary" />
              </div>

              <p className="mb-2 font-body text-xs tracking-widest uppercase text-primary">
                {cls.type}
              </p>
              <h3 className="mb-2 font-display text-2xl font-medium text-foreground">
                {cls.title}
              </h3>
              <p className="mb-4 font-body text-sm text-muted-foreground">
                with {cls.instructor}
              </p>

              <div className="mb-6 mt-auto flex flex-wrap gap-4 text-muted-foreground">
                <span className="flex items-center gap-1.5 font-body text-xs">
                  <Clock className="h-3.5 w-3.5" /> {cls.duration}
                </span>
                <span className="flex items-center gap-1.5 font-body text-xs">
                  <Users className="h-3.5 w-3.5" /> {cls.students} enrolled
                </span>
                <span className="flex items-center gap-1.5 font-body text-xs">
                  <Calendar className="h-3.5 w-3.5" /> {cls.nextDate}
                </span>
              </div>

              <div className="flex items-center justify-between border-t border-border/50 pt-6">
                <span className="font-display text-xl font-semibold text-primary">
                  {cls.price}
                </span>
                <button className="font-body text-xs font-medium tracking-widest uppercase text-foreground transition-colors hover:text-primary">
                  Enroll Now
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ClassesSection;
