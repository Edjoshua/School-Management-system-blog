const Footer = () => {
  return (
    <footer className="border-t border-border py-8 mt-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-wrap items-center justify-center gap-8 text-sm text-muted-foreground">
          <a href="/contact" className="hover:text-primary transition-colors">
            Contact Us
          </a>
          <a href="/privacy" className="hover:text-primary transition-colors">
            Privacy Policy
          </a>
          <a href="/terms" className="hover:text-primary transition-colors">
            Terms of Service
          </a>
          <div className="flex items-center gap-4">
            <span>Follow Us:</span>
            <a href="https://facebook.com" className="hover:text-primary transition-colors">
              Facebook
            </a>
            <a href="https://twitter.com" className="hover:text-primary transition-colors">
              Twitter
            </a>
            <a href="https://instagram.com" className="hover:text-primary transition-colors">
              Instagram
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
