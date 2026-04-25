const About = () => {
  return (
    <div className="max-w-5xl mx-auto px-4 py-10 text-gray-800">

  <h1 className="text-3xl font-bold mb-6 text-center">
    About Us
  </h1>

  <p className="mb-6 text-lg text-center">
    Welcome to ShopSphere — your one-stop destination for quality products at unbeatable prices.
  </p>

  <div className="space-y-6">

    <div>
      <h2 className="text-xl font-semibold mb-2">Our Mission</h2>
      <p>Our mission is simple — to make online shopping easy, affordable, and accessible for everyone.</p>
    </div>

    <div>
      <h2 className="text-xl font-semibold mb-2">What We Offer</h2>
      <p>We offer a wide range of products including electronics, fashion, and accessories.</p>
    </div>

    <div>
      <h2 className="text-xl font-semibold mb-2">Why Choose Us</h2>
      <ul className="list-disc ml-6">
        <li>High-quality products</li>
        <li>Affordable pricing</li>
        <li>Fast service</li>
        <li>User-friendly design</li>
      </ul>
    </div>

    <div>
      <h2 className="text-xl font-semibold mb-2">Developer Note</h2>
      <p>This project showcases my skills in React and Tailwind CSS, focusing on responsive design and clean UI.</p>
    </div>

  </div>

</div>
  );
};

export default About;