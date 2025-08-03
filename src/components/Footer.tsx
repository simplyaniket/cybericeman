import { Shield, Github, Twitter, Linkedin, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";

export const Footer = () => {
  return (
    <footer className="border-t border-border/50 bg-card/30 backdrop-blur-sm">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <Shield className="h-6 w-6 text-primary animate-pulse-red" />
              <span className="text-lg font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                Cyber ICEMAN
              </span>
            </div>
            <p className="text-sm text-muted-foreground">
              Securing the digital frontier with cutting-edge cybersecurity intelligence and research.
            </p>
            <div className="flex space-x-2">
              <Button size="icon" variant="outline" className="border-primary/20 hover:border-primary hover:bg-primary/10">
                <Github className="h-4 w-4" />
              </Button>
              <Button size="icon" variant="outline" className="border-primary/20 hover:border-primary hover:bg-primary/10">
                <Twitter className="h-4 w-4" />
              </Button>
              <Button size="icon" variant="outline" className="border-primary/20 hover:border-primary hover:bg-primary/10">
                <Linkedin className="h-4 w-4" />
              </Button>
              <Button size="icon" variant="outline" className="border-primary/20 hover:border-primary hover:bg-primary/10">
                <Mail className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="#content" className="hover:text-primary transition-colors">Daily Content</a></li>
              <li><a href="#vulnerabilities" className="hover:text-primary transition-colors">Vulnerabilities</a></li>
              <li><a href="#news" className="hover:text-primary transition-colors">Security News</a></li>
              <li><a href="#projects" className="hover:text-primary transition-colors">Projects</a></li>
              <li><a href="#cv" className="hover:text-primary transition-colors">CV</a></li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="font-semibold mb-4">Resources</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="#" className="hover:text-primary transition-colors">Security Tools</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Research Papers</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">CVE Database</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Threat Intel</a></li>
            </ul>
          </div>

          {/* Contact Me */}
          <div>
            <h3 className="font-semibold mb-4">Contact Me</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><strong className="text-primary">Aniket Singh</strong></li>
              <li>aniketsinghgl2004@gmail.com</li>
              <li>Manipal Academy of Higher Education</li>
              <li>MAHE Bengaluru</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border/50 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-sm text-muted-foreground">
            © 2024 Cyber ICEMAN. All rights reserved. Created by <span className="text-primary font-semibold">Aniket Singh</span>
          </p>
          <div className="flex space-x-6 text-sm text-muted-foreground mt-4 md:mt-0">
            <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-primary transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-primary transition-colors">Security Disclosure</a>
          </div>
        </div>
      </div>
    </footer>
  );
};