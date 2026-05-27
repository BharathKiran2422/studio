
'use client';

import { useState, useEffect, useCallback, useMemo } from 'react';
import { getAdminMessages, deleteAdminMessage, toggleAdminMessageStatus, verifyAdminPassword } from '@/app/actions';
import type { Message } from '@/lib/message-store';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useToast } from '@/hooks/use-toast';
import { formatDistanceToNow } from 'date-fns';
import { Trash2, CheckCircle, Mail, RefreshCw, ArrowLeft, Inbox, MessageSquare, User, Eye, EyeOff, Sparkles } from 'lucide-react';
import { PageTransitionWrapper } from '@/components/page-transition-wrapper';
import { cn } from '@/lib/utils';
import { Logo } from '@/components/layout/logo';
import { Badge } from '@/components/ui/badge';
import { motion, AnimatePresence } from 'framer-motion';

function AdminLogin({ onLogin }: { onLogin: (success: boolean) => void }) {
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const success = await verifyAdminPassword(password);
      if (success) {
        sessionStorage.setItem('isAdminAuthenticated', 'true');
        onLogin(true);
      } else {
        setError('Verification failed. Please try again.');
        onLogin(false);
      }
    } catch (err) {
      setError('An error occurred during verification.');
      onLogin(false);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-background p-6">
      <PageTransitionWrapper>
        <div className="w-full max-w-md space-y-12">
          <div className="flex flex-col items-center text-center space-y-6">
            <Logo className="h-16 w-32" />
            <div className="space-y-2">
              <h1 className="text-sm font-bold uppercase tracking-[0.5em] text-primary">Operations Access</h1>
              <p className="text-muted-foreground text-xs uppercase tracking-widest opacity-60">Authorized Personnel Only</p>
            </div>
          </div>
          
          <Card className="rounded-none border-border/50 bg-card/50 backdrop-blur-xl shadow-2xl">
            <CardContent className="p-8">
              <form onSubmit={handleSubmit} className="space-y-8">
                <div className="space-y-4">
                  <div className="relative">
                    <Input
                      type={showPassword ? 'text' : 'password'}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Access Token"
                      className="rounded-none border-x-0 border-t-0 border-b bg-transparent px-0 text-center text-lg tracking-widest focus-visible:ring-0 focus-visible:border-primary transition-all placeholder:text-muted-foreground/30 h-14"
                      required
                    />
                    <button
                        type="button"
                        className="absolute right-0 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-primary transition-colors"
                        onClick={() => setShowPassword(!showPassword)}
                    >
                        {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                    </button>
                  </div>
                  {error && <p className="text-destructive text-center text-[10px] font-bold uppercase tracking-widest">{error}</p>}
                </div>
                <Button type="submit" className="w-full h-14 rounded-none bg-primary text-primary-foreground font-bold text-[10px] uppercase tracking-[0.4em] hover:invert transition-all" disabled={loading}>
                  {loading ? 'VERIFYING...' : 'INITIALIZE ACCESS'}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </PageTransitionWrapper>
    </div>
  );
}

export default function AdminPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [selectedMessage, setSelectedMessage] = useState<Message | null>(null);
  const [activeTab, setActiveTab] = useState('all');
  const { toast } = useToast();

  const fetchMessages = useCallback(async () => {
    try {
      const fetchedMessages = await getAdminMessages();
      setMessages(fetchedMessages);
    } catch (error) {
      toast({
        title: 'System Error',
        description: 'Failed to synchronize communication logs.',
        variant: 'destructive',
      });
    }
  }, [toast]);

  useEffect(() => {
    const authStatus = sessionStorage.getItem('isAdminAuthenticated');
    if (authStatus === 'true') {
      setIsAuthenticated(true);
    } else {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (isAuthenticated) {
      setLoading(true);
      fetchMessages().finally(() => setLoading(false));
    }
  }, [isAuthenticated, fetchMessages]);

  const handleRefresh = async () => {
    setIsRefreshing(true);
    await fetchMessages();
    setIsRefreshing(false);
    toast({
        title: 'Synchronized',
        description: 'Communication logs updated.',
    });
  };

  const handleDelete = async (id: string) => {
    try {
      const success = await deleteAdminMessage(id);
      if (success) {
        setMessages((prev) => prev.filter((msg) => msg.id !== id));
        setSelectedMessage(null);
        toast({ title: 'Removed', description: 'Log entry deleted successfully.' });
      } else {
        throw new Error();
      }
    } catch (error) {
      toast({ title: 'Error', description: 'Action failed.', variant: 'destructive' });
    }
  };

  const handleToggleStatus = async (id: string) => {
    try {
      const success = await toggleAdminMessageStatus(id);
      if (success) {
        const updatedMessages = messages.map((msg) => 
            msg.id === id ? { ...msg, isRead: !msg.isRead } : msg
        );
        setMessages(updatedMessages);
        setSelectedMessage(prev => prev && prev.id === id ? { ...prev, isRead: !prev.isRead } : prev);
        toast({ title: 'Updated', description: 'Communication status modified.' });
      } else {
        throw new Error();
      }
    } catch (error) {
      toast({ title: 'Error', description: 'Update failed.', variant: 'destructive' });
    }
  };

  const toDate = (timestamp: any): Date => {
    if (timestamp instanceof Date) return timestamp;
    if (typeof timestamp === 'string') return new Date(timestamp);
    if (timestamp && typeof timestamp.seconds === 'number') {
      return new Date(timestamp.seconds * 1000 + (timestamp.nanoseconds || 0) / 1000000);
    }
    return new Date();
  };

  const filteredMessages = useMemo(() => {
    if (activeTab === 'read') return messages.filter(m => m.isRead);
    if (activeTab === 'unread') return messages.filter(m => !m.isRead);
    return messages;
  }, [messages, activeTab]);

  if (!isAuthenticated) {
    return <AdminLogin onLogin={setIsAuthenticated} />;
  }

  return (
    <PageTransitionWrapper>
<<<<<<< HEAD
      <div className="min-h-screen bg-background pt-32 pb-20 md:pt-40">
        <div className="container mx-auto px-6 max-w-7xl">
          
          {/* Admin Header */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-8 mb-12">
=======
      <div className="min-h-screen bg-background pt-24 pb-20">
        <div className="container mx-auto px-4 md:px-6 max-w-7xl">
          
          {/* Admin Header */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-12">
>>>>>>> af29bef (Fix the mobile responsiveness issues across the entire Yoloo! website wh)
            <div className="space-y-4 w-full">
               <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-1.5">
                  <Sparkles size={12} />
                  <span className="text-[10px] font-bold uppercase tracking-widest">Platform Console</span>
               </div>
<<<<<<< HEAD
               <h1 className="text-3xl sm:text-5xl md:text-7xl font-bold tracking-tighter uppercase leading-none break-words">
                 COMMUNICATION <br className="hidden sm:block" /> <span className="text-muted-foreground/40 italic font-serif font-light">LOGS.</span>
               </h1>
            </div>
            <div className="flex items-center gap-4 w-full md:w-auto overflow-x-auto pb-2 md:pb-0">
=======
               <h1 className="text-3xl sm:text-5xl md:text-7xl font-bold tracking-tighter uppercase leading-none break-words max-w-full overflow-hidden">
                  COMMUNICATION <br /> <span className="text-muted-foreground/40 italic font-serif font-light">LOGS.</span>
               </h1>
            </div>
            <div className="flex items-center gap-3 w-full md:w-auto">
>>>>>>> af29bef (Fix the mobile responsiveness issues across the entire Yoloo! website wh)
               <button 
                  onClick={handleRefresh} 
                  disabled={isRefreshing}
                  className="p-4 border border-border/50 hover:border-primary transition-all text-muted-foreground hover:text-primary shrink-0"
               >
                  <RefreshCw size={18} className={cn(isRefreshing && "animate-spin")} />
               </button>
               <button 
                  onClick={() => {
                    sessionStorage.removeItem('isAdminAuthenticated');
                    setIsAuthenticated(false);
                  }}
<<<<<<< HEAD
                  className="px-6 md:px-8 py-4 border border-border/50 font-bold text-[10px] uppercase tracking-widest hover:bg-foreground hover:text-background transition-all shrink-0 whitespace-nowrap"
=======
                  className="flex-1 md:flex-none px-6 md:px-8 py-4 border border-border/50 font-bold text-[10px] uppercase tracking-widest hover:bg-foreground hover:text-background transition-all whitespace-nowrap"
>>>>>>> af29bef (Fix the mobile responsiveness issues across the entire Yoloo! website wh)
               >
                  Terminate Session
               </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-px bg-border/30 border border-border/30 overflow-hidden shadow-2xl rounded-sm">
            
            {/* Sidebar: Message List */}
            <div className={cn(
              "lg:col-span-4 bg-background h-[70vh] flex flex-col border-r border-border/30",
              selectedMessage && "hidden lg:flex"
            )}>
              <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full flex-1 flex flex-col overflow-hidden">
<<<<<<< HEAD
                <div className="p-4 border-b border-border/30 bg-card/10 shrink-0 overflow-x-auto">
                  <TabsList className="w-full h-12 rounded-none bg-transparent gap-2 md:gap-4">
=======
                <div className="p-4 border-b border-border/30 bg-card/10 shrink-0">
                  <TabsList className="w-full h-10 md:h-12 rounded-none bg-transparent gap-2 md:gap-4">
>>>>>>> af29bef (Fix the mobile responsiveness issues across the entire Yoloo! website wh)
                    <TabsTrigger value="all" className="flex-1 rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent uppercase text-[9px] md:text-[10px] font-bold tracking-widest">All</TabsTrigger>
                    <TabsTrigger value="unread" className="flex-1 rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent uppercase text-[9px] md:text-[10px] font-bold tracking-widest">Unread</TabsTrigger>
                    <TabsTrigger value="read" className="flex-1 rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent uppercase text-[9px] md:text-[10px] font-bold tracking-widest">Read</TabsTrigger>
                  </TabsList>
                </div>

                <div className="flex-1 overflow-y-auto custom-scrollbar bg-card/5">
                  {loading ? (
                    <div className="p-12 text-center text-[10px] font-bold uppercase tracking-widest text-muted-foreground animate-pulse">Loading Logs...</div>
                  ) : filteredMessages.length === 0 ? (
                    <div className="p-20 text-center space-y-6">
                      <Inbox className="h-10 w-10 mx-auto text-muted-foreground/20" />
                      <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-muted-foreground/40">No records found</p>
                    </div>
                  ) : (
                    <div className="divide-y divide-border/30">
                      {filteredMessages.map((msg) => (
                        <button 
                          key={msg.id}
                          onClick={() => setSelectedMessage(msg)}
                          className={cn(
                            "w-full text-left p-5 md:p-6 hover:bg-card/50 transition-all duration-500 relative group",
                            selectedMessage?.id === msg.id && "bg-card/80",
                          )}
                        >
                          {!msg.isRead && (
                            <span className="absolute left-0 top-0 bottom-0 w-1 bg-primary group-hover:w-2 transition-all"></span>
                          )}
<<<<<<< HEAD
                          <div className="flex justify-between items-start mb-2 gap-4">
                            <div className="flex items-center gap-3 min-w-0">
                               <p className={cn("font-bold uppercase tracking-tighter text-base md:text-lg truncate", !msg.isRead ? "text-foreground" : "text-muted-foreground")}>{msg.name}</p>
                               {msg.userType && (
                                  <Badge variant="outline" className="rounded-none text-[8px] uppercase tracking-widest font-bold border-muted-foreground/20 px-2 shrink-0">
=======
                          <div className="flex justify-between items-start mb-2 gap-2">
                            <div className="flex flex-wrap items-center gap-2">
                               <p className={cn("font-bold uppercase tracking-tighter text-base md:text-lg truncate max-w-[150px]", !msg.isRead ? "text-foreground" : "text-muted-foreground")}>{msg.name}</p>
                               {msg.userType && (
                                  <Badge variant="outline" className="rounded-none text-[7px] md:text-[8px] uppercase tracking-widest font-bold border-muted-foreground/20 px-1.5 md:px-2">
>>>>>>> af29bef (Fix the mobile responsiveness issues across the entire Yoloo! website wh)
                                     {msg.userType}
                                  </Badge>
                               )}
                            </div>
<<<<<<< HEAD
                            <span className="text-[8px] md:text-[9px] font-bold uppercase tracking-widest text-muted-foreground/40 shrink-0">
=======
                            <span className="text-[8px] md:text-[9px] font-bold uppercase tracking-widest text-muted-foreground/40 whitespace-nowrap shrink-0 mt-1">
>>>>>>> af29bef (Fix the mobile responsiveness issues across the entire Yoloo! website wh)
                              {msg.createdAt ? formatDistanceToNow(toDate(msg.createdAt), { addSuffix: true }) : 'now'}
                            </span>
                          </div>
                          <p className="text-[10px] md:text-xs text-muted-foreground/60 truncate uppercase tracking-widest">{msg.email}</p>
<<<<<<< HEAD
                          <p className="text-xs md:text-sm text-muted-foreground mt-4 line-clamp-2 font-light italic leading-relaxed">"{msg.message}"</p>
=======
                          <p className="text-xs md:text-sm text-muted-foreground mt-4 line-clamp-1 font-light italic leading-relaxed">"{msg.message}"</p>
>>>>>>> af29bef (Fix the mobile responsiveness issues across the entire Yoloo! website wh)
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </Tabs>
            </div>

            {/* Content: Message Detail */}
            <div className={cn(
              "lg:col-span-8 bg-card/20 backdrop-blur-sm h-[70vh] flex flex-col relative overflow-hidden",
              !selectedMessage && "hidden lg:flex items-center justify-center bg-background"
            )}>
              <AnimatePresence mode="wait">
                {selectedMessage ? (
                  <motion.div 
                    key={selectedMessage.id}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="flex flex-col h-full overflow-hidden"
                  >
                    {/* Detail Header */}
                    <div className="p-6 md:p-12 border-b border-border/30 bg-background/50 shrink-0">
<<<<<<< HEAD
                        <div className="flex items-start md:items-center gap-4 md:gap-6 mb-4 md:mb-8">
                            <button className="lg:hidden p-3 border border-border/50 hover:bg-card shrink-0" onClick={() => setSelectedMessage(null)}>
                                <ArrowLeft size={16} />
                            </button>
                            <div className="flex-1 space-y-2 md:space-y-1 min-w-0">
                                <h2 className="text-2xl md:text-5xl font-bold tracking-tighter uppercase break-words">{selectedMessage.name}</h2>
                                <div className="flex flex-wrap gap-x-4 gap-y-2 text-[8px] md:text-[10px] font-bold uppercase tracking-widest text-muted-foreground/60">
                                   <span className="flex items-center gap-2 truncate"><Mail size={10} className="shrink-0"/> {selectedMessage.email}</span>
                                   {selectedMessage.mobileNumber && <span className="flex items-center gap-2 truncate"><User size={10} className="shrink-0"/> {selectedMessage.mobileNumber}</span>}
                                   <span className="flex items-center gap-2 italic shrink-0">{formatDistanceToNow(toDate(selectedMessage.createdAt), { addSuffix: true })}</span>
=======
                        <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
                            <div className="flex items-center gap-4 w-full md:w-auto">
                              <button className="lg:hidden p-3 border border-border/50 shrink-0" onClick={() => setSelectedMessage(null)}>
                                  <ArrowLeft size={16} />
                              </button>
                              <h2 className="text-2xl sm:text-3xl md:text-5xl font-bold tracking-tighter uppercase truncate">{selectedMessage.name}</h2>
                            </div>
                            <div className="flex-1 space-y-1">
                                <div className="flex flex-wrap gap-x-6 gap-y-2 text-[9px] md:text-[10px] font-bold uppercase tracking-widest text-muted-foreground/60">
                                   <span className="flex items-center gap-2"><Mail size={10}/> {selectedMessage.email}</span>
                                   {selectedMessage.mobileNumber && <span className="flex items-center gap-2"><User size={10}/> {selectedMessage.mobileNumber}</span>}
                                   <span className="flex items-center gap-2 italic">{formatDistanceToNow(toDate(selectedMessage.createdAt), { addSuffix: true })}</span>
>>>>>>> af29bef (Fix the mobile responsiveness issues across the entire Yoloo! website wh)
                                </div>
                            </div>
                            <div className="hidden md:flex gap-4 shrink-0">
                               <button 
                                  onClick={() => handleToggleStatus(selectedMessage.id)}
                                  className="p-4 border border-border/50 hover:border-primary hover:text-primary transition-all"
                                  title={selectedMessage.isRead ? 'Mark Unread' : 'Mark Read'}
                                >
                                  {selectedMessage.isRead ? <Mail size={18} /> : <CheckCircle size={18} />}
                               </button>
                               <button 
                                  onClick={() => handleDelete(selectedMessage.id)}
                                  className="p-4 border border-border/50 hover:border-destructive hover:text-destructive transition-all"
                                  title="Delete Log"
                                >
                                  <Trash2 size={18} />
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Message Body */}
                    <div className="flex-1 p-6 md:p-12 overflow-y-auto custom-scrollbar bg-background/30">
                        <div className="max-w-3xl space-y-6 md:space-y-8">
                            <p className="text-[9px] md:text-[10px] font-bold uppercase tracking-[0.5em] text-primary">Message Payload</p>
<<<<<<< HEAD
                            <p className="text-lg md:text-2xl font-light text-foreground leading-relaxed tracking-tight whitespace-pre-wrap italic">
=======
                            <p className="text-lg sm:text-xl md:text-2xl font-light text-foreground leading-relaxed tracking-tight whitespace-pre-wrap italic">
>>>>>>> af29bef (Fix the mobile responsiveness issues across the entire Yoloo! website wh)
                              "{selectedMessage.message}"
                            </p>
                        </div>
                    </div>

                    {/* Mobile Actions Footer */}
                    <div className="md:hidden p-4 border-t border-border/30 bg-background flex gap-3 shrink-0">
                        <button 
                          onClick={() => handleToggleStatus(selectedMessage.id)}
                          className="flex-1 py-4 border border-border/50 font-bold text-[9px] uppercase tracking-widest"
                        >
                          {selectedMessage.isRead ? 'Mark Unread' : 'Mark Read'}
                        </button>
                        <button 
                          onClick={() => handleDelete(selectedMessage.id)}
                          className="flex-1 py-4 border border-border/50 font-bold text-[9px] uppercase tracking-widest text-destructive"
                        >
                          Delete
                        </button>
                    </div>
                  </motion.div>
                ) : (
<<<<<<< HEAD
                  <div className="text-center space-y-6 opacity-20 group p-6">
=======
                  <div className="text-center space-y-6 opacity-20 group px-6">
>>>>>>> af29bef (Fix the mobile responsiveness issues across the entire Yoloo! website wh)
                    <MessageSquare size={60} className="mx-auto transition-transform group-hover:scale-110 duration-700" />
                    <div className="space-y-2">
                       <p className="text-[10px] font-bold uppercase tracking-[0.6em]">Awaiting Selection</p>
                       <p className="text-[10px] uppercase tracking-widest font-light">Select a log entry to view full payload</p>
                    </div>
                  </div>
                )}
              </AnimatePresence>
            </div>

          </div>
        </div>
      </div>
    </PageTransitionWrapper>
  );
}
