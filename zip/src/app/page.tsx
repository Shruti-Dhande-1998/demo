'use client';

import { useState, useEffect } from 'react';
import { useTheme } from 'next-themes';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import {
  CheckCircle2,
  Circle,
  Clock,
  Bug,
  Database,
  Code2,
  Layout,
  TestTube2,
  FileText,
  Mail,
  Phone,
  Linkedin,
  Menu,
  X,
  Terminal,
  ShieldCheck,
  Cpu,
  Zap,
  Layers,
  ArrowRight,
  Moon,
  Sun,
  Download,
} from 'lucide-react';
import { motion } from 'framer-motion';

export default function Portfolio() {
  const { theme, setTheme } = useTheme();
  const [activeSection, setActiveSection] = useState('summary');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [loadingComplete, setLoadingComplete] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // Complete loading animation after 2 seconds and mark as mounted
    const timer = setTimeout(() => {
      setLoadingComplete(true);
      setMounted(true);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  const whatsappMessage = encodeURIComponent(
    'Hi Shruti! I came across your portfolio and would like to connect with you.'
  );
  const whatsappUrl = `https://wa.me/919545319796?text=${whatsappMessage}`;
  const googleDriveUrl = 'https://drive.google.com/drive/u/0/folders/1LXOCTMF5EWHj6niq43F6rBENzcGQDrjJ';
  const emailUrl = 'mailto:shrutidhande7588@gmail.com';

  // Prevent hydration mismatch - don't render until mounted
  if (!mounted) {
    return <div className="min-h-screen flex flex-col bg-background">
      <div className="flex-1 animate-pulse" />
    </div>;
  }

  const navigationItems = [
    { id: 'summary', label: 'Summary', icon: FileText },
    { id: 'test-cases', label: 'Test Cases', icon: TestTube2 },
    { id: 'work-history', label: 'Work History', icon: Clock },
    { id: 'skills', label: 'Skills', icon: ShieldCheck },
    { id: 'education', label: 'Education', icon: Layout },
    { id: 'contact', label: 'Contact', icon: Mail },
  ];

  const projects = [
    {
      id: 1,
      name: 'Ambitious Women Portal',
      technology: 'PHP, SQL, WordPress',
      type: 'Functional Testing',
      status: 'Pass',
      description: 'Developed a dynamic community platform with comprehensive functional testing on user registration and login modules. Identified and resolved critical responsive design defects during mobile testing.',
      icon: Layout,
    },
    {
      id: 2,
      name: 'E-Commerce Test Automation',
      technology: 'Selenium, Java, TestNG',
      type: 'Automation Testing',
      status: 'Pass',
      description: 'Built automation framework using Selenium WebDriver and Java to automate critical business flows like Login and Checkout. Implemented TestNG annotations for test grouping and data-driven testing.',
      icon: Code2,
    },
  ];

  const workHistory = [
    {
      company: 'Eternity Web Solutions',
      position: 'Web Developer Intern',
      period: 'May 2022 – Aug 2022',
      location: 'Pune, Maharashtra',
      achievements: [
        'Developed and maintained responsive websites using HTML, CSS, JavaScript, and WordPress Elementor',
        'Performed manual functional testing on web pages ensuring 100% adherence to client requirements',
        'Executed cross-browser compatibility testing across Chrome, Firefox, Edge - 15% reduction in UI inconsistencies',
        'Collaborated with developers in Agile environment and documented bugs through Bug Life Cycle',
      ],
    },
  ];

  const skills = {
    automation: [
      { name: 'Selenium WebDriver', level: 50 },
      { name: 'TestNG Framework', level: 40 },
      { name: 'Maven', level: 55 },
      { name: 'Page Object Model (POM)', level: 55 },
      { name: 'XPath', level: 50 },
    ],
    manual: [
      { name: 'Functional Testing', level: 95 },
      { name: 'Regression Testing', level: 90 },
      { name: 'Smoke Testing', level: 95 },
      { name: 'Sanity Testing', level: 80 },
      { name: 'Integration Testing', level: 85 },
      { name: 'Cross-Browser Testing', level: 81 },
    ],
    languages: [
      { name: 'Core Java (OOPs, Collections)', level: 85 },
      { name: 'SQL (MySQL)', level: 80 },
      { name: 'HTML', level: 90 },
      { name: 'CSS', level: 85 },
      { name: 'JavaScript', level: 75 },
      { name: 'PHP', level: 70 },
    ],
    tools: [
      { name: 'JIRA (Defect Tracking)', level: 85 },
      { name: 'Eclipse IDE', level: 90 },
      { name: 'VS Code', level: 85 },
      { name: 'MS Excel', level: 80 },
    ],
    methodologies: [
      'SDLC',
      'STLC',
      'Agile (Scrum)',
      'Waterfall Model',
      'Defect Life Cycle',
    ],
  };

  const education = [
    {
      degree: 'Master of Computer Applications (MCA)',
      institution: 'SIMCA, Pune University',
      year: '2023',
      percentage: '79.04%',
    },
    {
      degree: 'Bachelor of Business Administration (BBA)',
      institution: 'S.I.O Arts & Commerce College, Pune University',
      year: '2021',
      percentage: '62.38%',
    },
  ];

  const scrollToSection = (sectionId: string) => {
    setActiveSection(sectionId);
    setMobileMenuOpen(false);
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Header / Dashboard */}
      <header className="sticky top-0 z-50 bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/60 border-b">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex items-center space-x-2">
              <Terminal className="h-6 w-6 text-accent" />
              <span className="font-code text-lg font-semibold">QA_Dashboard</span>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-1">
              {navigationItems.map((item) => (
                <Button
                  key={item.id}
                  variant={activeSection === item.id ? 'default' : 'ghost'}
                  size="sm"
                  onClick={() => scrollToSection(item.id)}
                  className="font-mono text-xs hover-scale"
                >
                  <item.icon className="h-4 w-4 mr-2" />
                  {item.label}
                </Button>
              ))}
            </nav>

            {/* Right Side Controls */}
            <div className="flex items-center space-x-2">
              {/* Dark Mode Toggle */}
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                className="hover-scale"
                aria-label="Toggle theme"
              >
                <Sun className="h-5 w-5" />
              </Button>

              {/* Mobile Menu Button */}
              <Button
                variant="ghost"
                size="sm"
                className="md:hidden"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              >
                {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </Button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t bg-card">
            <nav className="container mx-auto px-4 py-4 space-y-2">
              <div className="flex justify-end mb-2">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                  aria-label="Toggle theme"
                >
                  <Sun className="h-5 w-5" />
                </Button>
              </div>
              {navigationItems.map((item) => (
                <Button
                  key={item.id}
                  variant={activeSection === item.id ? 'default' : 'ghost'}
                  size="sm"
                  onClick={() => scrollToSection(item.id)}
                  className="w-full justify-start font-mono text-xs"
                >
                  <item.icon className="h-4 w-4 mr-2" />
                  {item.label}
                </Button>
              ))}
            </nav>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1">
        {/* Hero Section / Summary */}
        <section id="summary" className="py-16 md:py-24 border-b">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto">
              {/* Loading Bar Animation */}
              <div className="mb-8 overflow-hidden">
                <div className="flex items-center justify-between mb-2 font-mono text-xs text-muted-foreground">
                  <span>Initializing Portfolio...</span>
                  <span>{loadingComplete ? '100%' : 'Loading...'}</span>
                </div>
                <div className="h-2 bg-muted rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-accent rounded-full loading-bar"
                    initial={{ width: 0 }}
                    animate={{ width: '100%' }}
                    transition={{ duration: 2, ease: 'easeOut' }}
                  />
                </div>
              </div>

              {/* Main Content */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <div className="space-y-4">
                  <div className="font-mono text-sm text-accent flex items-center">
                    <CheckCircle2 className="h-4 w-4 mr-2" />
                    System Ready
                  </div>
                  
                  <h1 className="text-4xl md:text-6xl font-bold font-code text-foreground">
                    Shruti Dhande
                  </h1>
                  
                  <p className="text-xl md:text-2xl text-muted-foreground">
                    Quality Expert. Ensuring seamless user experiences through rigorous testing.
                  </p>

                  <p className="text-base text-muted-foreground max-w-2xl">
                    Detail-oriented MCA graduate and Software Test Engineer with strong expertise in
                    Manual and Automation Testing. Proficient in Java, Selenium WebDriver, TestNG, and SQL.
                    Skilled in SDLC, STLC, Bug Life Cycle, and writing comprehensive test scenarios.
                  </p>

                  <div className="flex flex-wrap items-center gap-3 pt-4">
                    <Badge variant="outline" className="font-mono text-xs hover-scale" style={{ borderColor: 'var(--yellow)', color: 'var(--yellow)' }}>
                      <CheckCircle2 className="h-3 w-3 mr-1" style={{ color: 'var(--yellow)' }} />
                      Manual Testing
                    </Badge>
                    <Badge variant="outline" className="font-mono text-xs hover-scale">
                      <CheckCircle2 className="h-3 w-3 mr-1 text-accent" />
                      Automation Testing
                    </Badge>
                    <Badge variant="outline" className="font-mono text-xs hover-scale">
                      <CheckCircle2 className="h-3 w-3 mr-1 text-accent" />
                      Root Cause Analysis
                    </Badge>
                    <Badge variant="outline" className="font-mono text-xs hover-scale" style={{ borderColor: 'var(--yellow)', color: 'var(--yellow)' }}>
                      <CheckCircle2 className="h-3 w-3 mr-1" style={{ color: 'var(--yellow)' }} />
                      White Box Testing
                    </Badge>
                  </div>

                  <div className="flex flex-wrap gap-3 pt-4">
                    <Button onClick={() => scrollToSection('test-cases')} className="font-mono text-xs shimmer hover-lift">
                      <TestTube2 className="h-4 w-4 mr-2" />
                      View Test Cases
                    </Button>
                    <Button
                      variant="outline"
                      onClick={() => scrollToSection('contact')}
                      className="font-mono text-xs hover-scale"
                    >
                      <Mail className="h-4 w-4 mr-2" />
                      Contact Me
                    </Button>
                    <a
                      href={googleDriveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center px-4 py-2 text-sm font-mono rounded-md hover-scale shimmer"
                      style={{
                        backgroundColor: 'var(--yellow)',
                        color: '#000',
                      }}
                    >
                      <Download className="h-4 w-4 mr-2" />
                      Download Resume
                    </a>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Test Cases / Projects Section */}
        <section id="test-cases" className="py-16 md:py-24 border-b">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-6xl mx-auto">
              <div className="mb-12">
                <div className="flex items-center space-x-3 mb-4">
                  <TestTube2 className="h-6 w-6 text-accent" />
                  <h2 className="text-3xl md:text-4xl font-bold font-code">Test_Cases</h2>
                </div>
                <p className="text-muted-foreground">
                  Key projects showcasing problem-solving through comprehensive testing strategies
                </p>
              </div>

              <div className="grid gap-6 md:grid-cols-2">
                {projects.map((project, index) => (
                  <motion.div
                    key={project.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                  >
                    <Card className="h-full hover:shadow-lg transition-shadow hover-scale shimmer">
                      <CardHeader>
                        <div className="flex items-start justify-between">
                          <div className="flex items-center space-x-3">
                            <div className="p-2 bg-accent/10 rounded-lg">
                              <project.icon className="h-5 w-5 text-accent" />
                            </div>
                            <div>
                              <CardTitle className="font-code text-lg">{project.name}</CardTitle>
                              <CardDescription className="font-mono text-xs">
                                {project.technology}
                              </CardDescription>
                            </div>
                          </div>
                          <Badge className={`font-mono text-xs ${project.status === 'Pass' ? 'status-pass' : 'status-fail'}`}>
                            <CheckCircle2 className="h-3 w-3 mr-1" />
                            {project.status}
                          </Badge>
                        </div>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div>
                          <div className="font-mono text-xs text-muted-foreground mb-2">
                            Test Type: {project.type}
                          </div>
                          <p className="text-sm text-foreground">{project.description}</p>
                        </div>
                        <Separator />
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-mono text-muted-foreground">Case_ID: TC-{String(project.id).padStart(3, '0')}</span>
                          <span className="font-mono text-accent">Results: Verified ✓</span>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Work History Section */}
        <section id="work-history" className="py-16 md:py-24 border-b">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto">
              <div className="mb-12">
                <div className="flex items-center space-x-3 mb-4">
                  <Clock className="h-6 w-6 text-accent" />
                  <h2 className="text-3xl md:text-4xl font-bold font-code">Work_History</h2>
                </div>
                <p className="text-muted-foreground">
                  Professional experience in QA and development
                </p>
              </div>

              <div className="space-y-6">
                {workHistory.map((job, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                  >
                    <Card>
                      <CardHeader>
                        <div className="space-y-2">
                          <CardTitle className="font-code text-xl">{job.position}</CardTitle>
                          <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
                            <span className="font-semibold text-foreground">{job.company}</span>
                            <span>•</span>
                            <span>{job.location}</span>
                            <span>•</span>
                            <span className="font-mono text-xs bg-muted px-2 py-1 rounded">
                              {job.period}
                            </span>
                          </div>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-3">
                          <div className="font-mono text-xs text-muted-foreground">
                            Key_Achievements:
                          </div>
                          <ul className="space-y-2">
                            {job.achievements.map((achievement, idx) => (
                              <li key={idx} className="flex items-start space-x-2 text-sm">
                                <CheckCircle2 className="h-4 w-4 text-accent mt-0.5 flex-shrink-0" />
                                <span>{achievement}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Skills Section */}
        <section id="skills" className="py-16 md:py-24 border-b">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-6xl mx-auto">
              <div className="mb-12">
                <div className="flex items-center space-x-3 mb-4">
                  <ShieldCheck className="h-6 w-6 text-accent" />
                  <h2 className="text-3xl md:text-4xl font-bold font-code">Technical_Skills</h2>
                </div>
                <p className="text-muted-foreground">
                  Comprehensive skill set for manual and automation testing
                </p>
              </div>

              <div className="grid gap-8 md:grid-cols-2">
                {/* Automation Testing */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5 }}
                >
                  <Card className="hover-scale">
                    <CardHeader>
                      <div className="flex items-center space-x-3">
                        <Zap className="h-5 w-5 text-accent" />
                        <CardTitle className="font-code">Automation Testing</CardTitle>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      {skills.automation.map((skill) => (
                        <div key={skill.name}>
                          <div className="flex justify-between text-sm mb-1">
                            <span className="font-mono text-xs">{skill.name}</span>
                            <span className="font-mono text-xs text-muted-foreground">{skill.level}%</span>
                          </div>
                          <div className="h-2 bg-muted rounded-full overflow-hidden">
                            <motion.div
                              className="h-full bg-accent rounded-full"
                              initial={{ width: 0 }}
                              whileInView={{ width: `${skill.level}%` }}
                              viewport={{ once: true }}
                              transition={{ duration: 1, delay: 0.2 }}
                            />
                          </div>
                        </div>
                      ))}
                    </CardContent>
                  </Card>
                </motion.div>

                {/* Manual Testing */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.1 }}
                >
                  <Card className="hover-scale">
                    <CardHeader>
                      <div className="flex items-center space-x-3">
                        <Bug className="h-5 w-5 text-accent" />
                        <CardTitle className="font-code">Manual Testing</CardTitle>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      {skills.manual.map((skill) => (
                        <div key={skill.name}>
                          <div className="flex justify-between text-sm mb-1">
                            <span className="font-mono text-xs">{skill.name}</span>
                            <span className="font-mono text-xs text-muted-foreground">{skill.level}%</span>
                          </div>
                          <div className="h-2 bg-muted rounded-full overflow-hidden">
                            <motion.div
                              className="h-full bg-accent rounded-full"
                              initial={{ width: 0 }}
                              whileInView={{ width: `${skill.level}%` }}
                              viewport={{ once: true }}
                              transition={{ duration: 1, delay: 0.2 }}
                            />
                          </div>
                        </div>
                      ))}
                    </CardContent>
                  </Card>
                </motion.div>

                {/* Languages & DB */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                >
                  <Card className="hover-scale">
                    <CardHeader>
                      <div className="flex items-center space-x-3">
                        <Code2 className="h-5 w-5 text-accent" />
                        <CardTitle className="font-code">Languages & Database</CardTitle>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      {skills.languages.map((skill) => (
                        <div key={skill.name}>
                          <div className="flex justify-between text-sm mb-1">
                            <span className="font-mono text-xs">{skill.name}</span>
                            <span className="font-mono text-xs text-muted-foreground">{skill.level}%</span>
                          </div>
                          <div className="h-2 bg-muted rounded-full overflow-hidden">
                            <motion.div
                              className="h-full bg-accent rounded-full"
                              initial={{ width: 0 }}
                              whileInView={{ width: `${skill.level}%` }}
                              viewport={{ once: true }}
                              transition={{ duration: 1, delay: 0.2 }}
                            />
                          </div>
                        </div>
                      ))}
                    </CardContent>
                  </Card>
                </motion.div>

                {/* Tools */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.3 }}
                >
                  <Card className="hover-scale">
                    <CardHeader>
                      <div className="flex items-center space-x-3">
                        <Cpu className="h-5 w-5 text-accent" />
                        <CardTitle className="font-code">Tools</CardTitle>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      {skills.tools.map((skill) => (
                        <div key={skill.name}>
                          <div className="flex justify-between text-sm mb-1">
                            <span className="font-mono text-xs">{skill.name}</span>
                            <span className="font-mono text-xs text-muted-foreground">{skill.level}%</span>
                          </div>
                          <div className="h-2 bg-muted rounded-full overflow-hidden">
                            <motion.div
                              className="h-full bg-accent rounded-full"
                              initial={{ width: 0 }}
                              whileInView={{ width: `${skill.level}%` }}
                              viewport={{ once: true }}
                              transition={{ duration: 1, delay: 0.2 }}
                            />
                          </div>
                        </div>
                      ))}
                    </CardContent>
                  </Card>
                </motion.div>
              </div>

              {/* Methodologies */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="mt-8"
              >
                <Card className="hover-scale">
                  <CardHeader>
                    <div className="flex items-center space-x-3">
                      <Layers className="h-5 w-5 text-accent" />
                      <CardTitle className="font-code">Methodologies</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-3">
                      {skills.methodologies.map((method, index) => (
                        <Badge key={method} variant="secondary" className="font-mono text-xs hover-scale" style={index % 2 === 0 ? { borderColor: 'var(--yellow)', color: 'var(--yellow)' } : {}}>
                          {method}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Education Section */}
        <section id="education" className="py-16 md:py-24 border-b">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto">
              <div className="mb-12">
                <div className="flex items-center space-x-3 mb-4">
                  <Layout className="h-6 w-6 text-accent" />
                  <h2 className="text-3xl md:text-4xl font-bold font-code">Education</h2>
                </div>
                <p className="text-muted-foreground">
                  Academic background and qualifications
                </p>
              </div>

              <div className="space-y-6">
                {education.map((edu, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                  >
                    <Card>
                      <CardContent className="pt-6">
                        <div className="flex items-start justify-between">
                          <div className="space-y-2">
                            <CardTitle className="font-code">{edu.degree}</CardTitle>
                            <div className="text-sm text-muted-foreground">
                              {edu.institution}
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="font-mono text-sm font-semibold text-accent">
                              {edu.percentage}
                            </div>
                            <div className="font-mono text-xs text-muted-foreground">
                              {edu.year}
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>

              {/* Personal Details */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="mt-8"
              >
                <Card>
                  <CardHeader>
                    <CardTitle className="font-code">Personal_Details</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="flex items-center space-x-3 text-sm">
                        <FileText className="h-4 w-4 text-muted-foreground" />
                        <span className="text-muted-foreground">Date of Birth:</span>
                        <span className="font-mono">04/08/1998</span>
                      </div>
                      <div className="flex items-center space-x-3 text-sm">
                        <CheckCircle2 className="h-4 w-4 text-accent" />
                        <span className="text-muted-foreground">Status:</span>
                        <Badge variant="outline" className="font-mono text-xs">
                          Available for opportunities
                        </Badge>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-16 md:py-24 border-b">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto">
              <div className="mb-12">
                <div className="flex items-center space-x-3 mb-4">
                  <Mail className="h-6 w-6 text-accent" />
                  <h2 className="text-3xl md:text-4xl font-bold font-code">Contact_Me</h2>
                </div>
                <p className="text-muted-foreground">
                  Let's connect and discuss opportunities
                </p>
              </div>

              <Card>
                <CardContent className="pt-6">
                  <div className="space-y-6">
                    {/* Download Resume */}
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5 }}
                    >
                      <a
                        href={googleDriveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block"
                      >
                        <Button className="w-full h-14 text-lg font-mono shimmer hover-lift" style={{ backgroundColor: 'var(--yellow)', color: '#000' }}>
                          <Download className="h-5 w-5 mr-2" />
                          Download Resume
                        </Button>
                      </a>
                      <p className="text-xs text-muted-foreground text-center mt-2">
                        View my complete resume on Google Drive
                      </p>
                    </motion.div>

                    <Separator />

                    {/* WhatsApp Contact */}
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5 }}
                    >
                      <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block"
                      >
                        <Button className="w-full h-16 text-lg font-mono bg-primary hover:bg-primary/90 shimmer hover-lift">
                          <Phone className="h-5 w-5 mr-2" />
                          Chat on WhatsApp
                        </Button>
                      </a>
                      <p className="text-xs text-muted-foreground text-center mt-2">
                        Click to start a WhatsApp conversation
                      </p>
                    </motion.div>

                    <Separator />

                    {/* Contact Information */}
                    <div className="grid gap-4 sm:grid-cols-2">
                      <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                      >
                        <div className="flex items-center space-x-3 p-4 border rounded-lg hover:border-accent/50 transition-colors hover-scale">
                          <Phone className="h-5 w-5 text-accent" />
                          <div className="space-y-1">
                            <div className="text-xs text-muted-foreground font-mono">Phone</div>
                            <div className="text-sm font-mono">+91-9545319796</div>
                          </div>
                        </div>
                      </motion.div>

                      <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                      >
                        <a
                          href="https://www.linkedin.com/in/shruti-dhande-3817201ab"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="block"
                        >
                          <div className="flex items-center space-x-3 p-4 border rounded-lg hover:border-accent/50 transition-colors hover-scale">
                            <Linkedin className="h-5 w-5 text-accent" />
                            <div className="space-y-1">
                              <div className="text-xs text-muted-foreground font-mono">LinkedIn</div>
                              <div className="text-sm font-mono">Connect</div>
                            </div>
                            <ArrowRight className="h-4 w-4 ml-auto text-muted-foreground" />
                          </div>
                        </a>
                      </motion.div>
                    </div>

                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: 0.3 }}
                    >
                      <a
                        href={emailUrl}
                        className="block"
                      >
                        <div className="flex items-center space-x-3 p-4 border rounded-lg hover-scale">
                          <Mail className="h-5 w-5 text-accent" />
                          <div className="space-y-1">
                            <div className="text-xs text-muted-foreground font-mono">Email</div>
                            <div className="text-sm font-mono">shrutidhande7588@gmail.com</div>
                          </div>
                          <ArrowRight className="h-4 w-4 ml-auto text-muted-foreground" />
                        </div>
                      </a>
                    </motion.div>

                    <Separator />

                    {/* Core Strengths */}
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: 0.4 }}
                    >
                      <div className="space-y-3">
                        <div className="font-mono text-xs text-muted-foreground">Core_Strengths:</div>
                        <div className="flex flex-wrap gap-2">
                          <Badge variant="outline" className="font-mono text-xs hover-scale" style={{ borderColor: 'var(--yellow)', color: 'var(--yellow)' }}>
                            Analytical Thinking
                          </Badge>
                          <Badge variant="outline" className="font-mono text-xs hover-scale" style={{ borderColor: 'var(--yellow)', color: 'var(--yellow)' }}>
                            Attention to Detail
                          </Badge>
                          <Badge variant="outline" className="font-mono text-xs hover-scale">
                            Adaptive Learner
                          </Badge>
                          <Badge variant="outline" className="font-mono text-xs hover-scale">
                            Team Collaboration
                          </Badge>
                        </div>
                      </div>
                    </motion.div>

                    {/* Languages */}
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: 0.5 }}
                    >
                      <div className="space-y-3">
                        <div className="font-mono text-xs text-muted-foreground">Languages:</div>
                        <div className="flex flex-wrap gap-2">
                          <Badge variant="outline" className="font-mono text-xs hover-scale" style={{ borderColor: 'var(--yellow)', color: 'var(--yellow)' }}>
                            English (Professional)
                          </Badge>
                          <Badge variant="outline" className="font-mono text-xs hover-scale">
                            Hindi
                          </Badge>
                          <Badge variant="outline" className="font-mono text-xs hover-scale" style={{ borderColor: 'var(--yellow)', color: 'var(--yellow)' }}>
                            Marathi
                          </Badge>
                        </div>
                      </div>
                    </motion.div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-card border-t mt-auto">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
            <div className="flex items-center space-x-2">
              <Terminal className="h-5 w-5 text-accent pulse-soft" />
              <span className="font-code text-sm">QA_Dashboard_v1.0</span>
            </div>
            <div className="flex items-center space-x-4 text-sm text-muted-foreground">
              <span className="font-mono text-xs">Build: 2026</span>
              <Separator orientation="vertical" className="h-4" />
              <span className="font-mono text-xs">Status: All Systems Operational ✓</span>
            </div>
            <div className="font-mono text-xs text-muted-foreground">
              © 2026 Shruti Dhande. All rights reserved.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
