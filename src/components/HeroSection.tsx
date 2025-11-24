import { Search } from "lucide-react";
import { Input } from "./ui/input";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";

const HeroSection = () => {
  return (
    <section className="relative h-[400px] overflow-hidden rounded-2xl">
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `url('https://source.unsplash.com/1600x900/?school,students,education')`,
        }}
      >
        <div className="absolute inset-0 bg-hero-overlay/90" />
      </div>

      <div className="relative h-full flex flex-col items-center justify-center text-center px-6 text-white">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">
          Welcome to Our School Blog
        </h1>
        <p className="text-lg mb-8 max-w-2xl opacity-95">
          Stay updated with the latest news and articles from our school community.
        </p>

        <div className="w-full max-w-xl mb-6">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Search articles..."
              className="pl-12 h-12 bg-white text-foreground"
            />
          </div>
        </div>

        <div className="flex flex-wrap gap-3 mb-6">
          <Button variant="secondary" className="bg-white/90 text-foreground hover:bg-white">
            Read More
          </Button>
          <Button variant="outline" className="border-white/50 text-foreground bg-white hover:bg-white/90">
            Subscribe
          </Button>
        </div>

        <div className="flex flex-wrap gap-2 justify-center">
          <Badge variant="secondary" className="bg-white/20 text-white hover:bg-white/30 cursor-pointer">
            Latest
          </Badge>
          <Badge variant="secondary" className="bg-white/20 text-white hover:bg-white/30 cursor-pointer">
            Popular
          </Badge>
          <Badge variant="secondary" className="bg-white/20 text-white hover:bg-white/30 cursor-pointer">
            Upcoming
          </Badge>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
