'use client';

import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Search, 
  Filter, 
  MapPin, 
  Building, 
  Clock, 
  TrendingUp, 
  Users, 
  CheckCircle,
  Upload,
  User,
  LogOut,
  Zap,
  ExternalLink,
  Star
} from 'lucide-react';
import { useRouter } from 'next/navigation';
import ProfileSetup from '@/components/ProfileSetup';
import JobCard from '@/components/JobCard';
import { mockJobs, mockMatches } from '@/lib/mockData';

export default function DashboardPage() {
  const [user, setUser] = useState<any>(null);
  const [profile, setProfile] = useState<any>(null);
  const [jobs, setJobs] = useState(mockJobs);
  const [matches, setMatches] = useState(mockMatches);
  const [applications, setApplications] = useState<any[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('score');
  const [filterLocation, setFilterLocation] = useState('all');
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    checkUser();
  }, []);

  const checkUser = async () => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      router.push('/auth');
      return;
    }

    setUser(user);
    
    // Check if profile exists
    const { data: profileData } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', user.id)
      .single();

    setProfile(profileData);

    // Load applications
    if (profileData) {
      const { data: appsData } = await supabase
        .from('applications')
        .select('*')
        .eq('profile_id', user.id);
      
      setApplications(appsData || []);
    }

    setLoading(false);
  };

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    router.push('/');
  };

  const handleApplyToJob = async (jobId: string) => {
    if (!user || !profile) return;

    const { error } = await supabase
      .from('applications')
      .insert({
        profile_id: user.id,
        job_id: jobId,
        status: 'applied'
      });

    if (!error) {
      setApplications(prev => [...prev, { 
        id: Math.random().toString(), 
        profile_id: user.id, 
        job_id: jobId, 
        status: 'applied',
        applied_at: new Date().toISOString()
      }]);
    }
  };

  const filteredJobs = jobs.filter(job => {
    const matchesSearch = job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         job.company.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesLocation = filterLocation === 'all' || job.location.toLowerCase().includes(filterLocation.toLowerCase());
    return matchesSearch && matchesLocation;
  });

  const sortedJobs = filteredJobs.sort((a, b) => {
    const matchA = matches.find(m => m.job_id === a.id);
    const matchB = matches.find(m => m.job_id === b.id);
    
    if (sortBy === 'score') {
      return (matchB?.fit_score || 0) - (matchA?.fit_score || 0);
    } else if (sortBy === 'date') {
      return new Date(b.posted_date).getTime() - new Date(a.posted_date).getTime();
    }
    return 0;
  });

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="text-center">
          <Zap className="h-12 w-12 text-blue-600 animate-spin mx-auto mb-4" />
          <p className="text-gray-600">Loading your dashboard...</p>
        </div>
      </div>
    );
  }

  if (!profile) {
    return <ProfileSetup user={user} onProfileCreated={setProfile} />;
  }

  const appliedJobIds = new Set(applications.map(app => app.job_id));
  const statsData = {
    totalJobs: jobs.length,
    highMatchJobs: matches.filter(m => m.fit_score >= 80).length,
    appliedJobs: applications.length,
    averageScore: Math.round(matches.reduce((sum, m) => sum + m.fit_score, 0) / matches.length)
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="bg-white border-b shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <Zap className="h-8 w-8 text-blue-600" />
              <span className="text-xl font-bold text-gray-900">AI Job Applier</span>
            </div>
            <div className="flex items-center space-x-4">
              <div className="text-sm text-gray-600">
                Welcome, {profile.full_name || user.email}
              </div>
              <Button variant="ghost" size="sm" onClick={handleSignOut}>
                <LogOut className="h-4 w-4 mr-2" />
                Sign Out
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Jobs</CardTitle>
              <Building className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{statsData.totalJobs}</div>
              <p className="text-xs text-muted-foreground">+12 from yesterday</p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">High Matches</CardTitle>
              <Star className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{statsData.highMatchJobs}</div>
              <p className="text-xs text-muted-foreground">80%+ fit score</p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Applications</CardTitle>
              <CheckCircle className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{statsData.appliedJobs}</div>
              <p className="text-xs text-muted-foreground">This week</p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Avg. Score</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{statsData.averageScore}%</div>
              <p className="text-xs text-muted-foreground">Match quality</p>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="jobs" className="space-y-6">
          <TabsList>
            <TabsTrigger value="jobs">Job Matches</TabsTrigger>
            <TabsTrigger value="applications">My Applications</TabsTrigger>
            <TabsTrigger value="profile">Profile</TabsTrigger>
          </TabsList>

          <TabsContent value="jobs" className="space-y-6">
            {/* Search and Filters */}
            <Card>
              <CardContent className="pt-6">
                <div className="flex flex-col sm:flex-row gap-4">
                  <div className="relative flex-1">
                    <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                    <Input
                      placeholder="Search jobs by title or company..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                  <Select value={sortBy} onValueChange={setSortBy}>
                    <SelectTrigger className="w-full sm:w-48">
                      <SelectValue placeholder="Sort by" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="score">Match Score</SelectItem>
                      <SelectItem value="date">Date Posted</SelectItem>
                    </SelectContent>
                  </Select>
                  <Select value={filterLocation} onValueChange={setFilterLocation}>
                    <SelectTrigger className="w-full sm:w-48">
                      <SelectValue placeholder="Location" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Locations</SelectItem>
                      <SelectItem value="remote">Remote</SelectItem>
                      <SelectItem value="san francisco">San Francisco</SelectItem>
                      <SelectItem value="new york">New York</SelectItem>
                      <SelectItem value="austin">Austin</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>

            {/* Job List */}
            <div className="space-y-4">
              {sortedJobs.map(job => {
                const match = matches.find(m => m.job_id === job.id);
                const isApplied = appliedJobIds.has(job.id);
                
                return (
                  <JobCard
                    key={job.id}
                    job={job}
                    match={match}
                    isApplied={isApplied}
                    onApply={() => handleApplyToJob(job.id)}
                  />
                );
              })}
            </div>
          </TabsContent>

          <TabsContent value="applications">
            <Card>
              <CardHeader>
                <CardTitle>My Applications</CardTitle>
                <CardDescription>Track your job application progress</CardDescription>
              </CardHeader>
              <CardContent>
                {applications.length === 0 ? (
                  <div className="text-center py-8">
                    <CheckCircle className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-600">No applications yet. Start applying to jobs!</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {applications.map(app => {
                      const job = jobs.find(j => j.id === app.job_id);
                      if (!job) return null;
                      
                      return (
                        <div key={app.id} className="border rounded-lg p-4 hover:bg-slate-50 transition-colors">
                          <div className="flex justify-between items-start">
                            <div>
                              <h3 className="font-semibold">{job.title}</h3>
                              <p className="text-gray-600">{job.company} • {job.location}</p>
                              <p className="text-sm text-gray-500 mt-1">
                                Applied on {new Date(app.applied_at).toLocaleDateString()}
                              </p>
                            </div>
                            <Badge variant={app.status === 'applied' ? 'default' : 'secondary'}>
                              {app.status}
                            </Badge>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="profile">
            <ProfileSetup user={user} profile={profile} onProfileCreated={setProfile} />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}