import { Link, useLocation } from "wouter";
import { useAuth } from "@/hooks/use-auth";
import { useLanguage } from "@/context/LanguageContext";
import { cn } from "@/lib/utils";
import {
  Home,
  CloudSun,
  Sprout,
  BookOpen,
  FlaskConical,
  LogOut,
  Menu,
  X
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { LanguageSelector } from "@/components/ui/LanguageSelector";
import { useState } from "react";
import { VoiceAssistant } from "@/components/voice/VoiceAssistant";

interface LayoutProps {
  children: React.ReactNode;
}

export function Layout({ children }: LayoutProps) {
  const [location] = useLocation();
  const { user, logout } = useAuth();
  const { t } = useLanguage();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { href: "/", label: t("nav.home"), icon: Home },
    { href: "/weather", label: t("nav.weather"), icon: CloudSun },
    { href: "/crops", label: t("nav.crops"), icon: Sprout },
    { href: "/schemes", label: t("nav.schemes"), icon: BookOpen },
    { href: "/soil-health", label: t("nav.soil"), icon: FlaskConical },
  ];

  return (
    <div className="min-h-screen bg-background flex flex-col md:flex-row">
      {/* Mobile Header */}
      <header className="md:hidden flex items-center justify-between p-4 bg-primary text-primary-foreground sticky top-0 z-40 shadow-md">
        <div className="flex items-center gap-2">
          <Sprout className="h-8 w-8 text-accent" />
          <h1 className="text-xl font-bold font-display">{t("app.title")}</h1>
        </div>
        <div className="flex items-center gap-2">
          <LanguageSelector />
          <Button variant="ghost" size="icon" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X /> : <Menu />}
          </Button>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div className="md:hidden fixed inset-0 z-30 bg-background/95 backdrop-blur-sm pt-20 px-6">
          <nav className="flex flex-col gap-4">
            {navItems.map((item) => (
              <Link key={item.href} href={item.href}>
                <div 
                  className={cn(
                    "flex items-center gap-4 p-4 rounded-xl text-lg font-medium transition-colors cursor-pointer",
                    location === item.href 
                      ? "bg-primary text-primary-foreground" 
                      : "bg-secondary/50 hover:bg-secondary text-foreground"
                  )}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <item.icon className="h-6 w-6" />
                  {item.label}
                </div>
              </Link>
            ))}
            {user && (
              <Button 
                variant="destructive" 
                className="mt-4 w-full h-12 text-lg" 
                onClick={() => {
                  logout();
                  setMobileMenuOpen(false);
                }}
              >
                <LogOut className="mr-2 h-5 w-5" />
                Logout
              </Button>
            )}
          </nav>
        </div>
      )}

      {/* Desktop Sidebar */}
      <aside className="hidden md:flex flex-col w-72 bg-primary text-primary-foreground p-6 fixed h-full shadow-2xl z-40">
        <div className="flex items-center gap-3 mb-10">
          <div className="bg-white/10 p-2 rounded-lg">
            <Sprout className="h-8 w-8 text-accent" />
          </div>
          <h1 className="text-2xl font-bold font-display tracking-tight">{t("app.title")}</h1>
        </div>

        <nav className="flex-1 flex flex-col gap-2">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href}>
               <div className={cn(
                  "flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 cursor-pointer group",
                  location === item.href
                    ? "bg-white/10 font-semibold shadow-inner text-white"
                    : "text-primary-foreground/70 hover:bg-white/5 hover:text-white"
                )}>
                <item.icon className={cn("h-5 w-5 transition-transform group-hover:scale-110", location === item.href ? "text-accent" : "")} />
                {item.label}
              </div>
            </Link>
          ))}
        </nav>

        <div className="mt-auto flex flex-col gap-4">
          <div className="flex items-center justify-between bg-white/5 p-3 rounded-lg">
             <span className="text-sm font-medium opacity-80">Language</span>
             <LanguageSelector />
          </div>
          
          {user && (
            <div className="flex items-center gap-3 px-4 py-3 rounded-lg bg-black/20">
              <div className="h-8 w-8 rounded-full bg-accent flex items-center justify-center text-white font-bold">
                {user.firstName?.[0] || "U"}
              </div>
              <div className="flex-1 overflow-hidden">
                <p className="text-sm font-medium truncate">{user.firstName}</p>
                <button onClick={() => logout()} className="text-xs text-red-300 hover:text-red-200 flex items-center gap-1">
                  <LogOut className="h-3 w-3" /> Logout
                </button>
              </div>
            </div>
          )}
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 md:ml-72 p-4 md:p-8 lg:p-12 overflow-y-auto min-h-screen">
        <div className="max-w-7xl mx-auto">
          {children}
        </div>
      </main>

      {/* Global Voice Assistant */}
      <VoiceAssistant />
    </div>
  );
}
