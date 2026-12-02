import HeroSection from "@/components/HeroSection";
import ArticleCard from "@/components/ArticleCard";
import TestimonialCard from "@/components/TestimonialCard";
import RecentPost from "@/components/RecentPost";
import Footer from "@/components/Footer";

const Index = () => {
  const articles = [
    {
      title: "The Importance of Extracurricular Activities",
      excerpt: "Extracurricular activities play a significant role in student development...",
      image: "https://source.unsplash.com/400x300/?education,activities",
      author: {
        name: "John Doe",
        avatar: "https://source.unsplash.com/100x100/?face,teacher",
      },
      tags: ["Extracurricular", "Development"],
    },
    {
      title: "Upcoming Science Fair!",
      excerpt: "Join us for the annual Science Fair on March 15th...",
      image: "https://source.unsplash.com/400x300/?science,fair",
      author: {
        name: "Jane Smith",
        avatar: "https://source.unsplash.com/100x100/?face,woman",
      },
      tags: ["Events", "Science"],
    },
  ];

  const testimonials = [
    {
      name: "Emily R.",
      avatar: "https://source.unsplash.com/100x100/?face,student,girl",
      rating: 5,
      text: "The best school experience ever!",
    },
    {
      name: "Michael T.",
      avatar: "https://source.unsplash.com/100x100/?face,student,boy",
      rating: 5,
      text: "Amazing teachers and facilities.",
    },
    {
      name: "Sara K.",
      avatar: "https://source.unsplash.com/100x100/?face,student,teen",
      rating: 5,
      text: "I love the community spirit here!",
    },
  ];

  const recentPosts = [
    {
      author: {
        name: "Anna L.",
        avatar: "https://source.unsplash.com/100x100/?face,student,girl,2",
        role: "Posted in Calculus",
      },
      image: "https://source.unsplash.com/800x600/?student,project,outdoor",
      caption: "Group projects are always fun!",
      tags: ["Projects", "Collaboration"],
    },
    {
      author: {
        name: "Rob E.",
        avatar: "https://source.unsplash.com/100x100/?face,student,boy,2",
        role: "Posted in Library",
      },
      image: "https://source.unsplash.com/800x600/?library,study,student",
      caption: "Make use of the library resources!",
      tags: ["Study", "Library"],
    },
  ];

  return (
    <>
      <HeroSection />

          <section className="mt-10 sm:mt-12">
            <div className="mb-6">
              <h2 className="mb-2 text-2xl font-bold sm:text-3xl">Latest Articles</h2>
              <p className="text-muted-foreground">
                Explore the most recent insights and updates.
              </p>
            </div>

            <div className="grid gap-4 lg:grid-cols-2 sm:gap-6">
              {articles.map((article, index) => (
                <ArticleCard key={index} {...article} />
              ))}
            </div>
          </section>

          <section className="mt-12 sm:mt-16">
            <div className="text-center mb-8">
              <h2 className="mb-2 text-2xl font-bold sm:text-3xl">What Our Students Say</h2>
              <p className="text-muted-foreground">
                Testimonials from our school community.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3 sm:gap-6">
              {testimonials.map((testimonial, index) => (
                <TestimonialCard key={index} {...testimonial} />
              ))}
            </div>
          </section>

          <section className="mt-12 sm:mt-16">
            <div className="text-center mb-8">
              <h2 className="mb-2 text-2xl font-bold sm:text-3xl">Recent Posts</h2>
              <p className="text-muted-foreground">
                Check out what our students are sharing.
              </p>
            </div>

            <div className="mx-auto grid max-w-4xl gap-4 lg:grid-cols-2 sm:gap-6">
              {recentPosts.map((post, index) => (
                <RecentPost key={index} {...post} />
              ))}
            </div>
          </section>

          <Footer />
    </>
  );
};

export default Index;
