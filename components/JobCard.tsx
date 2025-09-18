'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { 
  MapPin, 
  Building, 
  Clock, 
  DollarSign, 
  ExternalLink, 
  CheckCircle, 
  TrendingUp,
  Star
} from 'lucide-react';

interface Job {
  id: string;
  title: string;
  company: string;
  location: string;
  description: string;
  requirements: string;
  salary_min: number;
  salary_max: number;
  job_type: string;
  source_url: string;
  source_platform: string;
  posted_date: string;
}

interface JobMatch {
  fit_score: number;
  match_reasons: string[];
  missing_skills: string[];
  ai_analysis: string;
}

interface JobCardProps {
  job: Job;
  match?: JobMatch;
  isApplied: boolean;
  onApply: () => void;
}

export default function JobCard({ job, match, isApplied, onApply }: JobCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const getScoreColor = (score: number) => {
    if (score >= 90) return 'text-emerald-600 bg-emerald-50';
    if (score >= 80) return 'text-blue-600 bg-blue-50';
    if (score >= 70) return 'text-yellow-600 bg-yellow-50';
    return 'text-gray-600 bg-gray-50';
  };

  const getScoreBadgeColor = (score: number) => {
    if (score >= 90) return 'bg-emerald-100 text-emerald-800';
    if (score >= 80) return 'bg-blue-100 text-blue-800';
    if (score >= 70) return 'bg-yellow-100 text-yellow-800';
    return 'bg-gray-100 text-gray-800';
  };

  const formatSalary = (min: number, max: number) => {
    if (min === 0 && max === 0) return 'Salary not specified';
    if (min === 0) return `Up to $${max.toLocaleString()}`;
    if (max === 0) return `$${min.toLocaleString()}+`;
    return `$${min.toLocaleString()} - $${max.toLocaleString()}`;
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(now.getTime() - date.getTime());
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 0) return 'Today';
    if (diffDays === 1) return '1 day ago';
    if (diffDays < 7) return `${diffDays} days ago`;
    return date.toLocaleDateString();
  };

  return (
    <Card 
      className={`transition-all duration-300 hover:shadow-lg ${isHovered ? 'transform -translate-y-1' : ''}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <CardHeader className="pb-4">
        <div className="flex justify-between items-start">
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-2">
              <CardTitle className="text-lg">{job.title}</CardTitle>
              {match && (
                <Badge className={getScoreBadgeColor(match.fit_score)}>
                  <Star className="h-3 w-3 mr-1" />
                  {match.fit_score}% match
                </Badge>
              )}
            </div>
            <CardDescription className="flex items-center gap-4 text-sm">
              <span className="flex items-center gap-1">
                <Building className="h-4 w-4" />
                {job.company}
              </span>
              <span className="flex items-center gap-1">
                <MapPin className="h-4 w-4" />
                {job.location}
              </span>
              <span className="flex items-center gap-1">
                <Clock className="h-4 w-4" />
                {formatDate(job.posted_date)}
              </span>
            </CardDescription>
          </div>
          
          <div className="flex items-center gap-2">
            {isApplied ? (
              <Badge variant="default" className="bg-emerald-100 text-emerald-800">
                <CheckCircle className="h-3 w-3 mr-1" />
                Applied
              </Badge>
            ) : (
              <Button 
                onClick={onApply}
                className="bg-blue-600 hover:bg-blue-700 transition-colors"
                disabled={isApplied}
              >
                Apply Now
              </Button>
            )}
          </div>
        </div>

        {/* Match Score Progress */}
        {match && (
          <div className="mt-4">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm font-medium">AI Match Score</span>
              <span className={`text-sm font-semibold ${getScoreColor(match.fit_score).split(' ')[0]}`}>
                {match.fit_score}%
              </span>
            </div>
            <Progress value={match.fit_score} className="h-2" />
          </div>
        )}
      </CardHeader>

      <CardContent className="pt-0">
        <div className="space-y-4">
          {/* Job Details */}
          <div className="flex flex-wrap gap-4 text-sm text-gray-600">
            <span className="flex items-center gap-1">
              <DollarSign className="h-4 w-4" />
              {formatSalary(job.salary_min, job.salary_max)}
            </span>
            <Badge variant="outline">{job.job_type}</Badge>
            <Badge variant="outline">{job.source_platform}</Badge>
          </div>

          {/* Description Preview */}
          <div>
            <p className="text-sm text-gray-700 line-clamp-2">
              {job.description.length > 150 
                ? `${job.description.substring(0, 150)}...` 
                : job.description}
            </p>
            {job.description.length > 150 && (
              <Button 
                variant="ghost" 
                size="sm" 
                className="mt-2 p-0 h-auto text-blue-600 hover:text-blue-800"
                onClick={() => setIsExpanded(!isExpanded)}
              >
                {isExpanded ? 'Show less' : 'Read more'}
              </Button>
            )}
          </div>

          {/* Expanded Description */}
          {isExpanded && (
            <div className="border-t pt-4 space-y-3">
              <div>
                <h4 className="font-semibold text-sm mb-2">Full Job Description</h4>
                <p className="text-sm text-gray-700 whitespace-pre-line">{job.description}</p>
              </div>
              {job.requirements && (
                <div>
                  <h4 className="font-semibold text-sm mb-2">Requirements</h4>
                  <p className="text-sm text-gray-700">{job.requirements}</p>
                </div>
              )}
            </div>
          )}

          {/* AI Analysis */}
          {match && isExpanded && (
            <div className="border-t pt-4 space-y-3">
              <div>
                <h4 className="font-semibold text-sm mb-2 flex items-center gap-1">
                  <TrendingUp className="h-4 w-4 text-blue-600" />
                  AI Analysis
                </h4>
                <p className="text-sm text-gray-700">{match.ai_analysis}</p>
              </div>
              
              {match.match_reasons.length > 0 && (
                <div>
                  <h4 className="font-semibold text-sm mb-2 text-emerald-700">Why You're a Good Fit</h4>
                  <div className="flex flex-wrap gap-1">
                    {match.match_reasons.map(reason => (
                      <Badge key={reason} variant="secondary" className="text-xs">
                        {reason}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}
              
              {match.missing_skills.length > 0 && (
                <div>
                  <h4 className="font-semibold text-sm mb-2 text-orange-700">Skills to Develop</h4>
                  <div className="flex flex-wrap gap-1">
                    {match.missing_skills.map(skill => (
                      <Badge key={skill} variant="outline" className="text-xs">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Actions */}
          <div className="flex justify-between items-center pt-2">
            <Button 
              variant="outline" 
              size="sm"
              onClick={() => window.open(job.source_url, '_blank')}
            >
              <ExternalLink className="h-4 w-4 mr-2" />
              View Original
            </Button>
            
            {!isApplied && match && match.fit_score >= 70 && (
              <Badge className="bg-emerald-100 text-emerald-800">
                Recommended
              </Badge>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}