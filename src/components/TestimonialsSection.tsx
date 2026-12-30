import { Quote } from "lucide-react";

const testimonials = [
  {
    quote:
      "Anna is very professional, courteous and a nice person. She put together a great report and followed up smoothly.",
    name: "David Mccarthy",
    role: "Owner, Sundown & Rise Up Salon",
    address: "128 Maple Ave E, Vienna, VA 22180",
  },
  {
    quote:
      "Very thorough and informative. Good information and insights.",
    name: "Tim Fricker",
    role: "Owner, Bikes at Vienna",
    address: "128-A Church Street NW, Vienna, VA 22180",
  },
  {
    quote:
      "Loved looking through this well documented report! Amazing work that can be acted on, Anna!",
    name: "Stephanie Davari",
    role: "Owner, The Wise Butterfly Shop",
    address: "111 Church St NW, Ste 204, Vienna, VA 22180",
  },
  {
    quote:
      "The Green Lens Project provided a comprehensive review tailored to my business and included actionable remedies that I could implement relatively easily. The inclusion of websites for further information was extremely helpful, as well.",
    name: "Jen Morrow",
    role: "Owner, Bards Alley Bookshop",
    address: "110 Church St NW, Vienna, VA 22180",
  },
  {
    quote:
      "Working with students to identify opportunities for small businesses to improve our environmental footprint is a great experience and provides some solid ideas for us.",
    name: "Vanessa Stiffler-Claus",
    role: "Owner, The Wardrobe Rescue Consignment",
    address: "134 Church St NW, Vienna, VA 22180",
  },
];

const TestimonialsSection = () => {
  return (
    <section className="py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground text-center mb-12">
          What Business Owners Say
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {testimonials.map((testimonial, index) => (
            <figure key={index} className="border border-border p-8 flex flex-col md:last:odd:col-span-2">
              <Quote className="w-8 h-8 text-muted-foreground mb-4" />
              <blockquote className="text-foreground text-lg leading-relaxed flex-1 mb-6">
                “{testimonial.quote}”
              </blockquote>
              <figcaption>
                <div className="font-display font-bold text-foreground">{testimonial.name}</div>
                <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                <p className="text-sm text-muted-foreground">{testimonial.address}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
