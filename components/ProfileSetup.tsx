'use client';

import { useState } from 'react';
import { supabase } from '@/lib/supabase';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Upload, User, MapPin, DollarSign, Briefcase, X } from 'lucide-react';
import { useDropzone } from 'react-dropzone';

interface ProfileSetupProps {
  user: any;
  profile?: any;
  onProfileCreated: (profile: any) => void;
}

export default function ProfileSetup({ user, profile, onProfileCreated }: ProfileSetupProps) {
  const [formData, setFormData] = useState({
    full_name: profile?.full_name || '',
    email: profile?.email || user?.email || '',
    phone: profile?.phone || '',
    location: profile?.location || '',
    experience_years: profile?.experience_years || 0,
    salary_min: profile?.salary_min || 0,
    salary_max: profile?.salary_max || 0,
    skills: profile?.skills || [],
    preferred_roles: profile?.preferred_roles || [],
    preferred_locations: profile?.preferred_locations || []
  });
  
  const [newSkill, setNewSkill] = useState('');
  const [newRole, setNewRole] = useState('');
  const [newLocation, setNewLocation] = useState('');
  const [loading, setLoading] = useState(false);
  const [resumeFile, setResumeFile] = useState<File | null>(null);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    accept: {
      'application/pdf': ['.pdf'],
      'application/msword': ['.doc'],
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['.docx']
    },
    maxFiles: 1,
    onDrop: (acceptedFiles) => {
      if (acceptedFiles.length > 0) {
        setResumeFile(acceptedFiles[0]);
      }
    }
  });

  const addToArray = (field: 'skills' | 'preferred_roles' | 'preferred_locations', value: string) => {
    if (value.trim() && !formData[field].includes(value.trim())) {
      setFormData(prev => ({
        ...prev,
        [field]: [...prev[field], value.trim()]
      }));
    }
  };

  const removeFromArray = (field: 'skills' | 'preferred_roles' | 'preferred_locations', value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: prev[field].filter(item => item !== value)
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const { data, error } = await supabase
        .from('profiles')
        .upsert({
          id: user.id,
          ...formData,
          updated_at: new Date().toISOString()
        })
        .select()
        .single();

      if (error) throw error;

      onProfileCreated(data);
    } catch (error: any) {
      console.error('Error saving profile:', error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <User className="h-5 w-5" />
            <span>Profile Setup</span>
          </CardTitle>
          <CardDescription>
            Complete your profile to get personalized job matches and AI-powered recommendations
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Resume Upload */}
            <div className="space-y-2">
              <Label>Resume Upload</Label>
              <div 
                {...getRootProps()} 
                className={`border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-colors ${
                  isDragActive ? 'border-blue-400 bg-blue-50' : 'border-gray-300 hover:border-blue-400'
                }`}
              >
                <input {...getInputProps()} />
                <Upload className="h-8 w-8 text-gray-400 mx-auto mb-4" />
                {resumeFile ? (
                  <div>
                    <p className="text-sm font-medium text-gray-900">{resumeFile.name}</p>
                    <p className="text-xs text-gray-500">Ready to upload</p>
                  </div>
                ) : (
                  <div>
                    <p className="text-sm text-gray-600">
                      Drop your resume here, or click to browse
                    </p>
                    <p className="text-xs text-gray-500 mt-1">
                      Supports PDF, DOC, DOCX files
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Basic Information */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="full_name">Full Name</Label>
                <Input
                  id="full_name"
                  value={formData.full_name}
                  onChange={(e) => setFormData(prev => ({ ...prev, full_name: e.target.value }))}
                  placeholder="John Doe"
                  required
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                  placeholder="john@example.com"
                  required
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="phone">Phone</Label>
                <Input
                  id="phone"
                  value={formData.phone}
                  onChange={(e) => setFormData(prev => ({ ...prev, phone: e.target.value }))}
                  placeholder="+1 (555) 123-4567"
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="location">Current Location</Label>
                <Input
                  id="location"
                  value={formData.location}
                  onChange={(e) => setFormData(prev => ({ ...prev, location: e.target.value }))}
                  placeholder="San Francisco, CA"
                />
              </div>
            </div>

            {/* Experience and Salary */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label htmlFor="experience_years">Years of Experience</Label>
                <Input
                  id="experience_years"
                  type="number"
                  value={formData.experience_years}
                  onChange={(e) => setFormData(prev => ({ ...prev, experience_years: parseInt(e.target.value) || 0 }))}
                  placeholder="5"
                  min="0"
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="salary_min">Minimum Salary ($)</Label>
                <Input
                  id="salary_min"
                  type="number"
                  value={formData.salary_min}
                  onChange={(e) => setFormData(prev => ({ ...prev, salary_min: parseInt(e.target.value) || 0 }))}
                  placeholder="80000"
                  min="0"
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="salary_max">Maximum Salary ($)</Label>
                <Input
                  id="salary_max"
                  type="number"
                  value={formData.salary_max}
                  onChange={(e) => setFormData(prev => ({ ...prev, salary_max: parseInt(e.target.value) || 0 }))}
                  placeholder="120000"
                  min="0"
                />
              </div>
            </div>

            {/* Skills */}
            <div className="space-y-2">
              <Label>Skills</Label>
              <div className="flex gap-2">
                <Input
                  value={newSkill}
                  onChange={(e) => setNewSkill(e.target.value)}
                  placeholder="Add a skill (e.g., React, Python, AWS)"
                  onKeyPress={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      addToArray('skills', newSkill);
                      setNewSkill('');
                    }
                  }}
                />
                <Button 
                  type="button" 
                  onClick={() => {
                    addToArray('skills', newSkill);
                    setNewSkill('');
                  }}
                  disabled={!newSkill.trim()}
                >
                  Add
                </Button>
              </div>
              <div className="flex flex-wrap gap-2 mt-2">
                {formData.skills.map(skill => (
                  <Badge key={skill} variant="secondary" className="flex items-center gap-1">
                    {skill}
                    <X 
                      className="h-3 w-3 cursor-pointer hover:text-red-500" 
                      onClick={() => removeFromArray('skills', skill)}
                    />
                  </Badge>
                ))}
              </div>
            </div>

            {/* Preferred Roles */}
            <div className="space-y-2">
              <Label>Preferred Job Titles</Label>
              <div className="flex gap-2">
                <Input
                  value={newRole}
                  onChange={(e) => setNewRole(e.target.value)}
                  placeholder="Add preferred role (e.g., Software Engineer, Product Manager)"
                  onKeyPress={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      addToArray('preferred_roles', newRole);
                      setNewRole('');
                    }
                  }}
                />
                <Button 
                  type="button" 
                  onClick={() => {
                    addToArray('preferred_roles', newRole);
                    setNewRole('');
                  }}
                  disabled={!newRole.trim()}
                >
                  Add
                </Button>
              </div>
              <div className="flex flex-wrap gap-2 mt-2">
                {formData.preferred_roles.map(role => (
                  <Badge key={role} variant="outline" className="flex items-center gap-1">
                    {role}
                    <X 
                      className="h-3 w-3 cursor-pointer hover:text-red-500" 
                      onClick={() => removeFromArray('preferred_roles', role)}
                    />
                  </Badge>
                ))}
              </div>
            </div>

            {/* Preferred Locations */}
            <div className="space-y-2">
              <Label>Preferred Locations</Label>
              <div className="flex gap-2">
                <Input
                  value={newLocation}
                  onChange={(e) => setNewLocation(e.target.value)}
                  placeholder="Add preferred location (e.g., Remote, San Francisco, CA)"
                  onKeyPress={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      addToArray('preferred_locations', newLocation);
                      setNewLocation('');
                    }
                  }}
                />
                <Button 
                  type="button" 
                  onClick={() => {
                    addToArray('preferred_locations', newLocation);
                    setNewLocation('');
                  }}
                  disabled={!newLocation.trim()}
                >
                  Add
                </Button>
              </div>
              <div className="flex flex-wrap gap-2 mt-2">
                {formData.preferred_locations.map(location => (
                  <Badge key={location} variant="outline" className="flex items-center gap-1">
                    <MapPin className="h-3 w-3" />
                    {location}
                    <X 
                      className="h-3 w-3 cursor-pointer hover:text-red-500" 
                      onClick={() => removeFromArray('preferred_locations', location)}
                    />
                  </Badge>
                ))}
              </div>
            </div>

            <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700" disabled={loading}>
              {loading ? 'Saving Profile...' : 'Save Profile'}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}