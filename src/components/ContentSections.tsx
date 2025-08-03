import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Upload, AlertTriangle, FileText, Newspaper, Briefcase, Calendar, ExternalLink, Download } from "lucide-react";

export const ContentSections = () => {
  const vulnerabilities = [
    { id: "CVE-2024-1234", severity: "Critical", title: "Remote Code Execution in Apache", date: "2024-01-15" },
    { id: "CVE-2024-5678", severity: "High", title: "SQL Injection in WordPress Plugin", date: "2024-01-14" },
    { id: "CVE-2024-9012", severity: "Medium", title: "XSS Vulnerability in React Component", date: "2024-01-13" },
  ];

  const newsItems = [
    { title: "Major Ransomware Attack Targets Healthcare Sector", time: "2 hours ago", category: "Breaking" },
    { title: "New AI-Powered Threat Detection System Released", time: "5 hours ago", category: "Technology" },
    { title: "Government Issues New Cybersecurity Guidelines", time: "1 day ago", category: "Policy" },
    { title: "Zero-Day Exploit Found in Popular VPN Software", time: "2 days ago", category: "Vulnerability" },
  ];

  const projects = [
    { title: "Vulnerability Scanner", description: "Advanced network vulnerability assessment tool", tech: ["Python", "Nmap", "Django"] },
    { title: "Malware Analysis Platform", description: "Automated malware detection and analysis", tech: ["C++", "Machine Learning", "Docker"] },
    { title: "Security Audit Framework", description: "Comprehensive security auditing solution", tech: ["React", "Node.js", "PostgreSQL"] },
  ];

  return (
    <div className="space-y-16 py-16">
      {/* Daily Content Upload Section */}
      <section id="content" className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Daily Security Content
            </span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Upload and share the latest cybersecurity insights, research, and analysis with the community.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <Card className="border-border/50 bg-card/50 backdrop-blur-sm hover:border-primary/30 transition-all duration-300 group">
            <CardHeader>
              <div className="flex items-center space-x-2">
                <Upload className="h-5 w-5 text-primary group-hover:animate-pulse" />
                <CardTitle>Security Articles</CardTitle>
              </div>
              <CardDescription>Latest cybersecurity research and analysis</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground text-sm">
                Daily curated content on emerging threats, security tools, and best practices.
              </p>
            </CardContent>
          </Card>

          <Card className="border-border/50 bg-card/50 backdrop-blur-sm hover:border-primary/30 transition-all duration-300 group">
            <CardHeader>
              <div className="flex items-center space-x-2">
                <FileText className="h-5 w-5 text-primary group-hover:animate-pulse" />
                <CardTitle>Security Tutorials</CardTitle>
              </div>
              <CardDescription>Step-by-step security guides and tutorials</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground text-sm">
                Comprehensive guides covering penetration testing, malware analysis, and defense strategies.
              </p>
            </CardContent>
          </Card>

          <Card className="border-border/50 bg-card/50 backdrop-blur-sm hover:border-primary/30 transition-all duration-300 group">
            <CardHeader>
              <div className="flex items-center space-x-2">
                <AlertTriangle className="h-5 w-5 text-primary group-hover:animate-pulse" />
                <CardTitle>Threat Intelligence</CardTitle>
              </div>
              <CardDescription>Latest threat reports and intelligence</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground text-sm">
                Real-time threat intelligence, IOCs, and attack pattern analysis.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Vulnerabilities Section */}
      <section id="vulnerabilities" className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Latest Vulnerabilities
            </span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Stay updated with the most recent security vulnerabilities and their impact assessments.
          </p>
        </div>

        <div className="space-y-4">
          {vulnerabilities.map((vuln, index) => (
            <Card key={index} className="border-border/50 bg-card/50 backdrop-blur-sm hover:border-primary/30 transition-all duration-300 group">
              <CardContent className="p-6">
                <div className="flex items-center justify-between flex-wrap gap-4">
                  <div className="flex items-center space-x-4">
                    <Badge 
                      variant={vuln.severity === "Critical" ? "destructive" : vuln.severity === "High" ? "default" : "secondary"}
                      className="font-mono"
                    >
                      {vuln.severity}
                    </Badge>
                    <div>
                      <h3 className="font-semibold text-lg">{vuln.id}</h3>
                      <p className="text-muted-foreground">{vuln.title}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                      <Calendar className="h-4 w-4" />
                      <span>{vuln.date}</span>
                    </div>
                    <Button size="sm" variant="outline" className="border-primary/20 hover:border-primary hover:bg-primary/10">
                      <ExternalLink className="h-4 w-4 mr-2" />
                      Details
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* CV Upload Section */}
      <section id="cv" className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              CV & Portfolio
            </span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Showcase your cybersecurity expertise and professional experience.
          </p>
        </div>

        <Card className="max-w-2xl mx-auto border-border/50 bg-card/50 backdrop-blur-sm">
          <CardHeader className="text-center">
            <CardTitle className="flex items-center justify-center space-x-2">
              <FileText className="h-6 w-6 text-primary" />
              <span>Professional CV</span>
            </CardTitle>
            <CardDescription>
              Cybersecurity Professional Resume and Certifications
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="border border-border/50 rounded-lg p-8 text-center bg-secondary/20">
              <FileText className="h-12 w-12 text-primary mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">Aniket Singh</h3>
              <p className="text-muted-foreground mb-4">Cybersecurity Specialist</p>
              <p className="text-sm text-muted-foreground">
                Comprehensive resume showcasing expertise in penetration testing, 
                vulnerability assessment, and security research.
              </p>
            </div>
            <div className="flex justify-center">
              <Button variant="outline" className="border-primary/20 hover:border-primary hover:bg-primary/10">
                <Download className="h-4 w-4 mr-2" />
                Download CV
              </Button>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* News Section */}
      <section id="news" className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Security News
            </span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Latest updates from the cybersecurity world and threat landscape.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {newsItems.map((item, index) => (
            <Card key={index} className="border-border/50 bg-card/50 backdrop-blur-sm hover:border-primary/30 transition-all duration-300 group cursor-pointer">
              <CardContent className="p-6">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <Badge variant="outline" className="border-primary/20 text-primary">
                      {item.category}
                    </Badge>
                    <span className="text-sm text-muted-foreground">{item.time}</span>
                  </div>
                  <h3 className="font-semibold text-lg group-hover:text-primary transition-colors">
                    {item.title}
                  </h3>
                  <div className="flex items-center space-x-2 text-primary">
                    <Newspaper className="h-4 w-4" />
                    <span className="text-sm">Read more</span>
                    <ExternalLink className="h-3 w-3" />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Security Projects
            </span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Explore cutting-edge cybersecurity tools and research projects.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <Card key={index} className="border-border/50 bg-card/50 backdrop-blur-sm hover:border-primary/30 transition-all duration-300 group">
              <CardHeader>
                <div className="flex items-center space-x-2">
                  <Briefcase className="h-5 w-5 text-primary group-hover:animate-pulse" />
                  <CardTitle className="group-hover:text-primary transition-colors">
                    {project.title}
                  </CardTitle>
                </div>
                <CardDescription>{project.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((tech, techIndex) => (
                      <Badge key={techIndex} variant="secondary" className="text-xs">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                  <Button variant="outline" className="w-full border-primary/20 hover:border-primary hover:bg-primary/10">
                    <ExternalLink className="h-4 w-4 mr-2" />
                    View Project
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
};