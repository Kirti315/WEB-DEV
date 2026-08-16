const reasons = [
  {
    title: "5+ Years Experience",
    text: "Years of hands-on experience building real-world digital products."
  },
  {
    title: "Clean & Scalable Code",
    text: "We write maintainable code that can grow with your business."
  },
  {
    title: "Business Focused",
    text: "We don't just build websites. We build solutions around your goals."
  },
  {
    title: "Long-Term Support",
    text: "Our relationship doesn't end after your website goes live."
  }
];

function WhyUs() {
  return (
    <section className="section why-us">

      <div className="container">

        <div className="section-heading">

          <span className="eyebrow">WHY SITECRAFT</span>

          <h2>
            Why Businesses
            <span> Choose Us.</span>
          </h2>

        </div>

        <div className="reasons-grid">

          {reasons.map((reason, index) => (
            <div className="reason" key={index}>

              <span className="reason-number">
                0{index + 1}
              </span>

              <div>
                <h3>{reason.title}</h3>
                <p>{reason.text}</p>
              </div>

            </div>
          ))}

        </div>

      </div>

    </section>
  );
}

export default WhyUs;