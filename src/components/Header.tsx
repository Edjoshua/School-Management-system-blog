import { Search, MessageSquare, Bell, User, Menu, X } from "lucide-react";
import { Input } from "./ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Button } from "./ui/button";

interface HeaderProps {
  isMenuOpen: boolean;
  onMenuClick: () => void;
}

const Header = ({ isMenuOpen, onMenuClick }: HeaderProps) => {
  return (
    <header className="fixed left-0 right-0 top-0 z-20 h-16 border-b border-border bg-card md:left-64">
      <div className="flex h-full min-w-0 items-center gap-2 px-3 sm:gap-4 sm:px-6">
        <Button
          type="button"
          variant="ghost"
          size="icon"
          aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-controls="school-navigation"
          aria-expanded={isMenuOpen}
          onClick={onMenuClick}
          className="shrink-0 md:hidden"
        >
          {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </Button>

        <div className="min-w-0 max-w-md flex-1">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Search..."
              className="pl-10 bg-background"
            />
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-1 sm:gap-2">
          <Button variant="ghost" size="icon" aria-label="Messages" className="relative hidden sm:inline-flex">
            <MessageSquare className="w-5 h-5" />
          </Button>
          <Button variant="ghost" size="icon" aria-label="Notifications" className="relative">
            <Bell className="w-5 h-5" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-destructive rounded-full" />
          </Button>
          <Button variant="ghost" size="icon" aria-label="Profile" className="hidden sm:inline-flex">
            <User className="w-5 h-5" />
          </Button>

          <div className="flex items-center gap-2 border-l border-border pl-2 sm:gap-3 sm:pl-3">
            <Avatar className="h-8 w-8 sm:h-9 sm:w-9">
              <AvatarImage src="https://source.unsplash.com/random/100x100/?face,professional" />
              <AvatarFallback>JC</AvatarFallback>
            </Avatar>
            <div className="hidden lg:block">
              <p className="text-sm font-medium leading-none">Jocelyn Calzoni</p>
              <p className="text-xs text-muted-foreground mt-0.5">Administrator</p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
